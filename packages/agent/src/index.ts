import OpenAI from 'openai';
import { Recommendation, recommendOffline } from './offline.js';

type Provider = 'none' | 'ollama';

export interface AgentOptions {
  provider?: Provider;
  baseUrl?: string; // http://localhost:11434/v1 or /v1/
  model?: string; // llama3.2:3b
  apiKey?: string; // any string for Ollama
}

let __lastSource: 'ollama' | 'offline' = 'offline';
export function getLastSource() {
  return __lastSource;
}

function normalizeBaseUrl(url: string): string {
  return url.endsWith('/') ? url : url + '/';
}

function fallbackExample(structure: string): string {
  switch (structure) {
    case 'LinkedList':
      return `import { LinkedList } from '@delgadillox/ds-lib';
const ll = new LinkedList<number>();
ll.addLast(1); ll.addLast(2); ll.addFirst(0);
console.log(ll.toArray());`;
    case 'DoublyLinkedList':
      return `import { DoublyLinkedList } from '@delgadillox/ds-lib';
const dl = new DoublyLinkedList<string>();
dl.addLast('A'); dl.addLast('B'); dl.addFirst('Z');
console.log(dl.toArray());`;
    case 'Stack':
      return `import { Stack } from '@delgadillox/ds-lib';
const s = new Stack<number>();
s.push(1); s.push(2); console.log(s.peek());`;
    case 'Queue':
      return `import { Queue } from '@delgadillox/ds-lib';
const q = new Queue<string>();
q.enqueue('A'); q.enqueue('B'); console.log(q.peek());`;
    default:
      return fallbackExample('DoublyLinkedList');
  }
}

function preNormalizeExampleCode(raw: string) {
  const PLACEHOLDER = '__CODE_PLACEHOLDER__';
  let code: string | undefined;
  let text = raw;

  const mFence = text.match(/"exampleCode"\s*:\s*```[a-z]*\s*([\s\S]*?)```/i);
  if (mFence) {
    code = mFence[1];
    text = text.replace(mFence[0], `"exampleCode":"${PLACEHOLDER}"`);
    return { text, code, PLACEHOLDER };
  }

  const mBack = text.match(/"exampleCode"\s*:\s*`([\s\S]*?)`/i);
  if (mBack) {
    code = mBack[1];
    text = text.replace(mBack[0], `"exampleCode":"${PLACEHOLDER}"`);
    return { text, code, PLACEHOLDER };
  }

  return { text, code, PLACEHOLDER };
}

function sliceTopLevelJson(text: string): string | null {
  const i0 = text.indexOf('{');
  if (i0 === -1) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = i0; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
    } else {
      if (ch === '"') inStr = true;
      else if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) return text.slice(i0, i + 1);
      }
    }
  }
  return null;
}

function recoverByRegex(text: string) {
  const mStruct = /"structure"\s*:\s*"(LinkedList|DoublyLinkedList|Stack|Queue)"/i.exec(text);
  const structure = (mStruct?.[1] ?? 'DoublyLinkedList') as
    | 'LinkedList'
    | 'DoublyLinkedList'
    | 'Stack'
    | 'Queue';

  const mRat = /"rationale"\s*:\s*"([^"]*)"/i.exec(text);
  const rationale = mRat?.[1] ?? 'Heuristic fallback rationale.';

  return {
    structure,
    rationale,
    exampleLanguage: 'typescript' as const,
    exampleCode: fallbackExample(structure),
  };
}

export async function recommend(
  prompt: string,
  options: AgentOptions = {}
): Promise<Recommendation> {
  const provider = (
    options.provider ??
    (process.env.SK_PROVIDER as Provider) ??
    'none'
  ).toLowerCase() as Provider;

  if (provider !== 'ollama') {
    __lastSource = 'offline';
    return recommendOffline(prompt);
  }

  const baseUrlRaw = options.baseUrl ?? process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434/v1';
  const baseUrl = normalizeBaseUrl(baseUrlRaw);
  const model = options.model ?? process.env.OLLAMA_MODEL ?? 'llama3.2:3b';
  const apiKey = options.apiKey ?? process.env.OLLAMA_API_KEY ?? 'ollama';

  const client = new OpenAI({ baseURL: baseUrl, apiKey });

  const sys = [
    'You are DS-Copilot. Choose one among: LinkedList, DoublyLinkedList, Stack, Queue.',
    'OUTPUT RULES:',
    '- Return ONLY a valid JSON object (no markdown, no backticks, no extra text).',
    '- Use double-quoted strings. No trailing commas.',
    '- For "exampleCode", return a single JSON string with \\n for newlines (no code fences).',
    'Required shape:',
    '{ "structure": "LinkedList|DoublyLinkedList|Stack|Queue",',
    '  "rationale": "short reason",',
    '  "exampleLanguage": "typescript",',
    '  "exampleCode": "import ...\\n..." }',
  ].join(' ');

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      messages: [
        { role: 'system', content: sys },
        { role: 'user', content: prompt },
      ],
    });

    const raw = completion.choices?.[0]?.message?.content?.trim() ?? '';
    if (process.env.DEBUG_AGENT) {
      console.error('[agent] raw text from model:\n', raw);
    }

    const pre = preNormalizeExampleCode(raw);

    const jsonSlice = sliceTopLevelJson(pre.text);
    if (process.env.DEBUG_AGENT) {
      console.error('[agent] extracted json slice:\n', jsonSlice);
    }

    if (jsonSlice) {
      try {
        const obj: any = JSON.parse(jsonSlice);

        if (pre.code && obj && obj.exampleCode === pre.PLACEHOLDER) {
          obj.exampleCode = pre.code;
        }

        const rec = Recommendation.parse(obj); // zod validation
        __lastSource = 'ollama';
        return rec;
      } catch (e) {
        if (process.env.DEBUG_AGENT) console.error('[agent] JSON parse/validate error:', e);
        const rec = recoverByRegex(raw);
        __lastSource = 'ollama';
        return rec as Recommendation;
      }
    }

    if (raw) {
      const rec = recoverByRegex(raw);
      __lastSource = 'ollama';
      return rec as Recommendation;
    }

    __lastSource = 'offline';
    return recommendOffline(prompt);
  } catch (err) {
    if (process.env.DEBUG_AGENT) console.error('[agent] Ollama error:', err);
    __lastSource = 'offline';
    return recommendOffline(prompt);
  }
}

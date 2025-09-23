import { Command } from 'commander';
import { recommend, getLastSource } from '@delgadillox/agent';

const program = new Command();
program
  .name('ds-copilot')
  .description('Recommend data structures and show examples')
  .version('0.0.1');

program
  .command('recommend')
  .description('Suggest a data structure from natural language')
  .argument('<need...>', 'Describe your need')
  .option('--provider <name>', 'none|ollama', process.env.SK_PROVIDER ?? 'none')
  .option(
    '--base-url <url>',
    'OpenAI-compatible base URL',
    process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434/v1'
  )
  .option('--model <id>', 'Model id (e.g., llama3.2:3b)', process.env.OLLAMA_MODEL ?? 'llama3.2:3b')
  .option('--api-key <key>', 'API key if required', process.env.OLLAMA_API_KEY ?? 'ollama')
  .action(async (need, opts) => {
    const prompt = Array.isArray(need) ? need.join(' ') : String(need);

    const rec = await recommend(prompt, {
      provider: opts.provider,
      baseUrl: opts.baseUrl,
      model: opts.model,
      apiKey: opts.apiKey,
    });

    console.log(`Source: ${getLastSource()}`);
    console.log(`Structure: ${rec.structure}`);
    console.log(`Why: ${rec.rationale}`);
    console.log('Example:\n' + rec.exampleCode);
  });

program
  .command('ping')
  .description('Quick check')
  .action(() => console.log('ds-lib ready'));

program.addHelpText(
  'after',
  `
Examples:
  ds-copilot recommend "bounded stack of recent actions; order matters" --provider ollama --model llama3.2:3b
  ds-copilot recommend "fast inserts mid-list" --provider none --json
`
);

program.parse(process.argv);

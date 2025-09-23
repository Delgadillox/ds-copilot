import { z } from 'zod';

export const Recommendation = z.object({
  structure: z.enum(['LinkedList', 'DoublyLinkedList', 'Stack', 'Queue']),
  rationale: z.string(),
  exampleLanguage: z.literal('typescript'),
  exampleCode: z.string(),
});
export type Recommendation = z.infer<typeof Recommendation>;

const dsExamples = {
  LinkedList: () => `
import { LinkedList } from '@delgadillox/ds-lib';
const ll = new LinkedList<number>();
ll.addLast(1); ll.addLast(2); ll.addFirst(0);
console.log(ll.toArray());`,
  DoublyLinkedList: () => `
import { DoublyLinkedList } from '@delgadillox/ds-lib';
const dl = new DoublyLinkedList<string>();
dl.addLast('A'); dl.addLast('B'); dl.addFirst('Z');
console.log(dl.toArray());`,
  Stack: () => `
import { Stack } from '@delgadillox/ds-lib';
const s = new Stack<number>();
s.push(1); s.push(2); console.log(s.peek());`,
  Queue: () => `
import { Queue } from '@delgadillox/ds-lib';
const q = new Queue<string>();
q.enqueue('A'); q.enqueue('B'); console.log(q.peek());`,
};

export function recommendOffline(prompt: string): Recommendation {
  const p = prompt.toLowerCase();

  if (/\bstack\b|\bundo\b|\blifo\b/.test(p)) {
    return {
      structure: 'Stack',
      rationale: 'LIFO operations (push/pop) suggested by keywords.',
      exampleLanguage: 'typescript',
      exampleCode: dsExamples.Stack(),
    };
  }
  if (/\bqueue\b|\bfifo\b|\bbfs\b|\bprinter\b|\bjobs?\b/.test(p)) {
    return {
      structure: 'Queue',
      rationale: 'FIFO pattern hinted by the description.',
      exampleLanguage: 'typescript',
      exampleCode: dsExamples.Queue(),
    };
  }
  if (/\b(insert|delete).*middle\b|\bfrequent inserts?\b|\bsplice\b/.test(p)) {
    return {
      structure: 'DoublyLinkedList',
      rationale: 'Frequent inserts/removals in the middle or both ends fit a doubly linked list.',
      exampleLanguage: 'typescript',
      exampleCode: dsExamples.DoublyLinkedList(),
    };
  }
  if (/\bappend( only)?\b|\bstream\b|\btraverse\b/.test(p)) {
    return {
      structure: 'LinkedList',
      rationale: 'Append + traversal with rare tail removals suits a singly linked list.',
      exampleLanguage: 'typescript',
      exampleCode: dsExamples.LinkedList(),
    };
  }
  return {
    structure: 'DoublyLinkedList',
    rationale: 'Balanced default for O(1) head/tail operations.',
    exampleLanguage: 'typescript',
    exampleCode: dsExamples.DoublyLinkedList(),
  };
}

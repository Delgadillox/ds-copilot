import { Stack, Queue } from '../src';

test('Stack push/pop/peek', () => {
  const s = new Stack<number>();
  s.push(1);
  s.push(2);
  s.push(3);
  expect(s.peek()).toBe(3);
  expect(s.size).toBe(3);
  expect(s.pop()).toBe(3);
  expect(s.pop()).toBe(2);
  expect(s.pop()).toBe(1);
  expect(s.pop()).toBeUndefined();
});

test('Queue enqueue/dequeue/peek', () => {
  const q = new Queue<string>();
  q.enqueue('a');
  q.enqueue('b');
  expect(q.peek()).toBe('a');
  expect(q.dequeue()).toBe('a');
  expect(q.dequeue()).toBe('b');
  expect(q.dequeue()).toBeUndefined();
});

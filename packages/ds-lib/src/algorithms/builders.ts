import { LinkedList } from '../structures/LinkedList';
import { DoublyLinkedList } from '../structures/DoublyLinkedList';
import { Stack } from '../structures/Stack';
import { Queue } from '../structures/Queue';

/** Build a singly LinkedList from array (order preserved). */
export function buildLinkedListFromArray<T>(arr: Iterable<T>): LinkedList<T> {
  const list = new LinkedList<T>();
  for (const v of arr) list.addLast(v);
  return list;
}

/** Build a doubly LinkedList from array (order preserved). */
export function buildDoublyLinkedListFromArray<T>(arr: Iterable<T>): DoublyLinkedList<T> {
  const list = new DoublyLinkedList<T>();
  for (const v of arr) list.addLast(v);
  return list;
}

/** Build a Stack: last element of array becomes top. */
export function buildStackFromArray<T>(arr: Iterable<T>): Stack<T> {
  const s = new Stack<T>();
  for (const v of arr) s.push(v);
  return s;
}

/** Build a Queue: first element of array dequeues first. */
export function buildQueueFromArray<T>(arr: Iterable<T>): Queue<T> {
  const q = new Queue<T>();
  for (const v of arr) q.enqueue(v);
  return q;
}

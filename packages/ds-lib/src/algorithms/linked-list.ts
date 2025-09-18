/* Singly */
import { LinkedList } from '../structures/LinkedList';
import type { ISinglyNode, INode } from '../types';
/* Doubly */
import { DoublyLinkedList } from '../structures/DoublyLinkedList';

/** Reverse a singly linked list in-place. O(n), O(1) extra space. */
export function reverseLinkedList<T>(list: LinkedList<T>): void {
  const anyList = list as any;
  let prev: ISinglyNode<T> | null = null;
  let curr: ISinglyNode<T> | null = anyList.head ?? null;
  anyList.tail = anyList.head ?? null;
  while (curr) {
    const next = curr.next as ISinglyNode<T> | null;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  anyList.head = prev;
}

/** Reverse a doubly linked list in-place. O(n), O(1) extra space. */
export function reverseDoublyLinkedList<T>(list: DoublyLinkedList<T>): void {
  const anyList = list as any;
  let curr: INode<T> | null = anyList.head;

  // Swap head and tail first
  const oldHead = anyList.head;
  anyList.head = anyList.tail;
  anyList.tail = oldHead;

  while (curr) {
    const nextNode: INode<T> | null = curr.next as INode<T> | null;
    curr.next = curr.prev;
    curr.prev = nextNode;
    curr = nextNode;
  }
}

/** Floyd's cycle detection on singly list. O(n), O(1). */
export function hasCycle<T>(list: LinkedList<T>): boolean {
  const anyList = list as any;
  let slow: ISinglyNode<T> | null = anyList.head ?? null;
  let fast: ISinglyNode<T> | null = anyList.head ?? null;
  while (fast && (fast.next as ISinglyNode<T> | null)) {
    slow = slow ? (slow.next as ISinglyNode<T> | null) : null;
    fast = (fast.next as ISinglyNode<T> | null)?.next as ISinglyNode<T> | null;
    if (slow && fast && slow === fast) return true;
  }
  return false;
}

/** Returns the value at cycle entry, or undefined if no cycle. */
export function findCycleStart<T>(list: LinkedList<T>): T | undefined {
  const anyList = list as any;
  let slow: ISinglyNode<T> | null = anyList.head ?? null;
  let fast: ISinglyNode<T> | null = anyList.head ?? null;

  while (fast && (fast.next as ISinglyNode<T> | null)) {
    slow = slow ? (slow.next as ISinglyNode<T> | null) : null;
    fast = (fast.next as ISinglyNode<T> | null)?.next as ISinglyNode<T> | null;
    if (slow && fast && slow === fast) break;
  }
  if (!fast || !(fast.next as ISinglyNode<T> | null)) return undefined;

  let p1: ISinglyNode<T> | null = anyList.head ?? null;
  let p2: ISinglyNode<T> | null = slow;
  while (p1 !== p2) {
    p1 = p1 ? (p1.next as ISinglyNode<T> | null) : null;
    p2 = p2 ? (p2.next as ISinglyNode<T> | null) : null;
  }
  return p1?.value;
}

/** Testing helper: create a cycle pointing tail.next to node at index (>=0). */
export function __unsafeMakeCycle<T>(list: LinkedList<T>, index: number): void {
  const anyList = list as any;
  if (!anyList.head) return;
  let i = 0;
  let entry: ISinglyNode<T> | null = anyList.head;
  while (i < index && entry) {
    entry = entry.next as ISinglyNode<T> | null;
    i++;
  }
  if (!entry) throw new RangeError('Index out of bounds');
  let tail = anyList.head as ISinglyNode<T>;
  while (tail.next) tail = tail.next as ISinglyNode<T>;
  tail.next = entry;
}

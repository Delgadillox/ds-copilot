import { DoublyLinkedList } from './DoublyLinkedList';

/**
 * A **FIFO queue** built on top of {@link DoublyLinkedList}.
 *
 * ### Complexity (amortized)
 * - `enqueue` (push at tail): **O(1)**
 * - `dequeue` (remove from head): **O(1)**
 * - `peek` (read head): **O(1)**
 * - Iteration / `print` / `toArray` (via list): **O(n)**
 *
 * Iteration yields values **from front to back** (head → tail).
 *
 * @template T Element type stored in the queue.
 * @example
 * const q = new Queue<string>();
 * q.enqueue('a'); q.enqueue('b'); // front='a'
 * q.peek();       // 'a'
 * q.dequeue();    // 'a'
 * q.dequeue();    // 'b'
 * q.dequeue();    // undefined (empty)
 * @category Queues
 */
export class Queue<T> implements Iterable<T> {
  /** Internal storage with O(1) head/tail ops. */
  private list = new DoublyLinkedList<T>();

  /** Number of elements in the queue. O(1). */
  get size(): number {
    return this.list.size;
  }

  /** Whether the queue is empty. O(1). */
  isEmpty(): boolean {
    return this.list.isEmpty();
  }

  /**
   * Removes all elements. O(1).
   * @example
   * q.clear(); q.size; // 0
   */
  clear(): void {
    this.list.clear();
  }

  /**
   * Prints the queue as `"a <-> b <-> c"`. O(n).
   * @remarks Debug helper; not for hot paths in production.
   */
  print(): void {
    this.list.print();
  }

  /**
   * Returns an iterator from front to back. O(1) per step.
   * @example
   * for (const v of q) console.log(v);
   */
  [Symbol.iterator](): Iterator<T> {
    return this.list[Symbol.iterator]();
  }

  /**
   * Adds an element at the **back** (tail). O(1).
   * @param value Value to enqueue.
   */
  enqueue(value: T): void {
    this.list.addLast(value);
  }

  /**
   * Removes and returns the **front** (head). O(1).
   * @returns The dequeued value, or `undefined` if empty.
   */
  dequeue(): T | undefined {
    return this.list.removeFirst();
  }

  /**
   * Reads the **front** element without removing it. O(1).
   * @returns The front value, or `undefined` if empty.
   */
  peek(): T | undefined {
    return this.list.peekFirst();
  }
}

import { DoublyLinkedList } from './DoublyLinkedList';

/**
 * A **LIFO stack** built on top of {@link DoublyLinkedList}.
 *
 * Internally, the list's **tail** is used as the stack **top** so that
 * `push`, `pop`, and `peek` are all constant-time.
 *
 * ### Complexity (amortized)
 * - `push` (append at tail): **O(1)**
 * - `pop`  (remove from tail): **O(1)**
 * - `peek` (read tail): **O(1)**
 * - Iteration / `print` / `toArray` (via list): **O(n)**
 *
 * Iteration yields values **from bottom to top** (head → tail).
 *
 * @template T Element type stored in the stack.
 * @example
 * const s = new Stack<number>();
 * s.push(1); s.push(2); s.push(3); // top=3
 * s.peek();    // 3
 * s.pop();     // 3
 * [...s];      // [1, 2]
 * @category Stacks
 */
export class Stack<T> implements Iterable<T> {
  /** Internal storage with O(1) tail operations. */
  private list = new DoublyLinkedList<T>();

  /** Number of elements in the stack. O(1). */
  get size(): number {
    return this.list.size;
  }

  /** Whether the stack is empty. O(1). */
  isEmpty(): boolean {
    return this.list.isEmpty();
  }

  /**
   * Removes all elements. O(1).
   * @example
   * s.clear(); s.size; // 0
   */
  clear(): void {
    this.list.clear();
  }

  /**
   * Prints the stack (bottom → top) as `"a <-> b <-> c"`. O(n).
   * @remarks Debug helper; not intended for hot paths.
   */
  print(): void {
    this.list.print();
  }

  /**
   * Returns an iterator from **bottom to top** (head → tail). O(1) per step.
   * @example
   * for (const v of s) console.log(v);
   */
  [Symbol.iterator](): Iterator<T> {
    return this.list[Symbol.iterator]();
  }

  /**
   * Pushes a value onto the **top**. O(1).
   * @param value Value to push.
   */
  push(value: T): void {
    this.list.addLast(value);
  }

  /**
   * Removes and returns the **top** value. O(1).
   * @returns The popped value, or `undefined` if empty.
   */
  pop(): T | undefined {
    return this.list.removeLast();
  }

  /**
   * Reads the **top** value without removing it. O(1).
   * @returns The top value, or `undefined` if empty.
   */
  peek(): T | undefined {
    return this.list.peekLast();
  }
}

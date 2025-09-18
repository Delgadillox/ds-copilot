import type { ICollection, ISinglyNode } from '../types';

/**
 * A classic **singly linked list** (head/tail with `next` pointers).
 *
 * ### Complexity (amortized)
 * - `addFirst` / `removeFirst`: **O(1)**
 * - `addLast`: **O(1)**
 * - `removeLast`: **O(n)** (needs to find the penultimate node)
 * - `addAt(index)` / `get(index)`: **O(n)**
 * - `toArray` / full iteration: **O(n)**
 *
 * Iteration yields values **from head to tail**.
 *
 * @template T Element type stored in the list.
 * @example
 * const ll = new LinkedList<number>();
 * ll.addFirst(2);      // [2]
 * ll.addFirst(1);      // [1, 2]
 * ll.addLast(3);       // [1, 2, 3]
 * ll.removeLast();     // returns 3, list = [1, 2]
 * console.log([...ll]) // [1, 2]
 * @category Lists
 */
export class LinkedList<T> implements ICollection<T> {
  private head: ISinglyNode<T> | null = null;
  private tail: ISinglyNode<T> | null = null;
  private _size: number = 0;

  /**
   * Returns an iterator that yields values **from head to tail**.
   * Each `next()` call is O(1).
   * @example
   * const ll = new LinkedList<number>();
   * ll.addLast(1); ll.addLast(2);
   * for (const v of ll) console.log(v); // 1, 2
   */
  [Symbol.iterator](): Iterator<T> {
    let current = this.head;
    return {
      next: (): IteratorResult<T> => {
        if (current) {
          const value = current.value;
          current = current.next;
          return { value, done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }

  /**
   * Number of elements in the list. O(1).
   */
  get size(): number {
    return this._size;
  }

  /**
   * Whether the list is empty. O(1).
   * @returns `true` if size is 0.
   */
  isEmpty(): boolean {
    return this._size === 0;
  }

  /**
   * Removes all elements, resetting head and tail. O(1).
   * @example
   * ll.clear();
   * ll.size; // 0
   */
  clear(): void {
    this.head = this.tail = null;
    this._size = 0;
  }

  /**
   * Materializes the list into a plain array (head → tail).
   * @returns Array of values (O(n)).
   */
  toArray(): T[] {
    const array: T[] = [];
    let current = this.head;
    while (current) {
      array.push(current.value);
      current = current.next;
    }
    return array;
  }

  /**
   * Prints the list as `"a -> b -> c"`. O(n).
   * @remarks Debug helper; not intended for production logging hot-paths.
   */
  print(): void {
    console.log(this.toArray().join(' -> '));
  }

  /**
   * Inserts a value at the **head**. O(1).
   * @param value Value to insert.
   * @example
   * ll.addFirst(10); // becomes [10, ...]
   */
  addFirst(value: T): void {
    const node: ISinglyNode<T> = { value, next: this.head };
    if (!this.head) {
      this.tail = node;
    }
    this.head = node;
    this._size++;
  }

  /**
   * Inserts a value at the **tail**. O(1).
   * @param value Value to insert.
   * @example
   * ll.addLast(10); // becomes [..., 10]
   */
  addLast(value: T): void {
    const node: ISinglyNode<T> = { value, next: null };
    if (this.tail) {
      this.tail.next = node;
    } else {
      this.head = node;
    }
    this.tail = node;
    this._size++;
  }

  /**
   * Inserts a value at a specific **index**. O(n).
   * @param index Position in range `[0, size]`.
   * @param value Value to insert.
   * @throws {RangeError} If `index` is out of bounds.
   * @example
   * // given [0, 2], addAt(1, 1) → [0, 1, 2]
   */
  addAt(index: number, value: T): void {
    if (index < 0 || index > this._size) {
      throw new RangeError('Index out of bounds');
    }
    if (index === 0) {
      this.addFirst(value);
      return;
    }
    if (index === this._size) {
      this.addLast(value);
      return;
    }
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      if (current) {
        current = current.next;
      }
    }
    const node: ISinglyNode<T> = { value, next: current ? current.next : null };
    if (current) {
      current.next = node;
    }
    this._size++;
  }

  /**
   * Removes and returns the value at the **head**. O(1).
   * @returns The removed value, or `null` if empty.
   */
  removeFirst(): T | null {
    if (!this.head) return null;
    const value = this.head.value;
    this.head = this.head.next;
    this._size--;
    if (this._size === 0) {
      this.tail = null;
    }
    return value;
  }

  /**
   * Removes and returns the value at the **tail**. **O(n)**.
   * @returns The removed value, or `null` if empty.
   * @remarks For constant-time removals at tail, use {@link DoublyLinkedList}.
   */
  removeLast(): T | null {
    if (!this.tail) return null;
    if (this._size === 1) {
      const value = this.tail.value;
      this.head = this.tail = null;
      this._size = 0;
      return value;
    }
    let current = this.head;
    while (current && current.next !== this.tail) {
      current = current.next;
    }
    const value = this.tail.value;
    if (current) {
      current.next = null;
      this.tail = current;
    }
    this._size--;
    return value;
  }

  /**
   * Returns the value at the **head** without removing it. O(1).
   * @returns The first value, or `null` if empty.
   */
  peekFirst(): T | null {
    return this.head ? this.head.value : null;
  }

  /**
   * Returns the value at the **tail** without removing it. O(1).
   * @returns The last value, or `null` if empty.
   */
  peekLast(): T | null {
    return this.tail ? this.tail.value : null;
  }

  /**
   * Returns the value at a given index. O(n).
   * @param index Position in range `[0, size - 1]`.
   * @returns The value at `index`, or `null` if not found.
   * @throws {RangeError} If `index` is out of bounds.
   */
  get(index: number): T | null {
    if (index < 0 || index >= this._size) {
      throw new RangeError('Index out of bounds');
    }
    let current = this.head;
    for (let i = 0; i < index; i++) {
      if (current) {
        current = current.next;
      }
    }
    return current ? current.value : null;
  }
}

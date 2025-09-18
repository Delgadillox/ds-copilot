import type { ICollection, INode } from '../types';

/**
 * A classic **doubly linked list** (head/tail with `next`/`prev` pointers).
 *
 * ### Complexity (amortized)
 * - `addFirst` / `removeFirst`: **O(1)**
 * - `addLast`  / `removeLast`:  **O(1)**
 * - `addAt(index)` / `get(index)`: **O(n)**
 * - `toArray` / full iteration: **O(n)**
 *
 * The list preserves insertion order and iterates **from head to tail**.
 *
 * @template T Element type stored in the list.
 * @example
 * const dl = new DoublyLinkedList<number>();
 * dl.addLast(1);        // [1]
 * dl.addFirst(0);       // [0, 1]
 * dl.addAt(2, 2);       // [0, 1, 2]
 * dl.removeFirst();     // returns 0, list = [1, 2]
 * dl.peekLast();        // 2
 * console.log([...dl]); // [1, 2]
 * @category Lists
 */
export class DoublyLinkedList<T> implements ICollection<T> {
  private head: INode<T> | null = null;
  private tail: INode<T> | null = null;
  private _size: number = 0;

  /**
   * Returns an iterator that yields values **from head to tail**.
   * Each `next()` call is O(1).
   * @example
   * const dl = new DoublyLinkedList<number>();
   * dl.addLast(1); dl.addLast(2);
   * for (const v of dl) console.log(v); // 1, 2
   */
  [Symbol.iterator](): Iterator<T> {
    let current = this.head;
    return {
      next: (): IteratorResult<T> => {
        if (current) {
          const value = current.value;
          current = current.next as INode<T> | null;
          return { value, done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }

  /**
   * Number of elements in the list.
   * @returns Current size (O(1)).
   */
  get size(): number {
    return this._size;
  }

  /**
   * Whether the list is empty.
   * @returns `true` if size is 0 (O(1)).
   */
  isEmpty(): boolean {
    return this._size === 0;
  }

  /**
   * Removes all elements, resetting head and tail.
   * @remarks This is an O(1) operation (pointers are dropped).
   * @example
   * dl.clear();
   * dl.size; // 0
   */
  clear(): void {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  /**
   * Materializes the list into a plain array.
   * @returns Array with the list values in order (O(n)).
   */
  toArray(): T[] {
    const array: T[] = [];
    let current = this.head;
    while (current) {
      array.push(current.value);
      current = current.next as INode<T> | null;
    }
    return array;
  }

  /**
   * Prints the list as `"a <-> b <-> c"`.
   * @remarks Primarily a debugging helper. O(n).
   */
  print(): void {
    console.log(this.toArray().join(' <-> '));
  }

  /**
   * Inserts a value at the **head**.
   * @complexity Time O(1), Space O(1)
   * @param value Value to insert.
   * @example
   * dl.addFirst(10); // becomes [10, ...]
   */
  addFirst(value: T): void {
    const node: INode<T> = { value, next: this.head, prev: null };
    if (this.head) {
      (this.head as INode<T>).prev = node;
    } else {
      this.tail = node;
    }
    this.head = node;
    this._size++;
  }

  /**
   * Inserts a value at the **tail**.
   * @complexity Time O(1), Space O(1)
   * @param value Value to insert.
   * @example
   * dl.addLast(10); // becomes [..., 10]
   */
  addLast(value: T): void {
    const node: INode<T> = { value, next: null, prev: this.tail };
    if (this.tail) {
      (this.tail as INode<T>).next = node;
    } else {
      this.head = node;
    }
    this.tail = node;
    this._size++;
  }

  /**
   * Inserts a value at a specific **index**.
   * @complexity Time O(n), Space O(1)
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
      current = current!.next as INode<T>;
    }
    const node: INode<T> = { value, next: current!.next, prev: current };
    (current!.next as INode<T>).prev = node;
    current!.next = node;
    this._size++;
  }

  /**
   * Removes and returns the value at the **head**.
   * @complexity Time O(1), Space O(1)
   * @returns The removed value, or `undefined` if empty.
   */
  removeFirst(): T | undefined {
    if (!this.head) return undefined;
    const value = this.head.value;
    this.head = this.head.next as INode<T> | null;
    if (this.head) {
      this.head.prev = null;
    } else {
      this.tail = null;
    }
    this._size--;
    return value;
  }

  /**
   * Removes and returns the value at the **tail**.
   * @complexity Time O(1), Space O(1)
   * @returns The removed value, or `undefined` if empty.
   */
  removeLast(): T | undefined {
    if (!this.tail) return undefined;
    const value = this.tail.value;
    this.tail = this.tail.prev as INode<T> | null;
    if (this.tail) {
      this.tail.next = null;
    } else {
      this.head = null;
    }
    this._size--;
    return value;
  }

  /**
   * Returns the value at the **head** without removing it.
   * @returns The first value, or `undefined` if empty.
   */
  peekFirst(): T | undefined {
    return this.head?.value;
  }

  /**
   * Returns the value at the **tail** without removing it.
   * @returns The last value, or `undefined` if empty.
   */
  peekLast(): T | undefined {
    return this.tail?.value;
  }

  /**
   * Returns the value at a given index.
   * @complexity Time O(n), Space O(1)
   * @param index Position in range `[0, size - 1]`.
   * @returns The value at `index`.
   * @throws {RangeError} If `index` is out of bounds.
   */
  get(index: number): T | undefined {
    if (index < 0 || index >= this._size) {
      throw new RangeError('Index out of bounds');
    }
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current!.next as INode<T>;
    }
    return current?.value;
  }
}

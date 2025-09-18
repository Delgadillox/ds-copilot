import { DoublyLinkedList } from '../src';

describe('DoublyLinkedList', () => {
  test('addFirst/addLast/pop/push semantics', () => {
    const dl = new DoublyLinkedList<number>();
    dl.addFirst(2); // [2]
    dl.addFirst(1); // [1,2]
    dl.addLast(3); // [1,2,3]
    expect(dl.peekFirst()).toBe(1);
    expect(dl.peekLast()).toBe(3);
    expect(dl.toArray()).toEqual([1, 2, 3]);
  });

  test('removeFirst/removeLast O(1)', () => {
    const dl = new DoublyLinkedList<number>();
    dl.addLast(1);
    dl.addLast(2);
    dl.addLast(3);
    expect(dl.removeFirst()).toBe(1);
    expect(dl.removeLast()).toBe(3);
    expect(dl.removeLast()).toBe(2);
    expect(dl.removeLast()).toBeUndefined();
  });

  test('get bounds', () => {
    const dl = new DoublyLinkedList<number>();
    dl.addLast(10);
    dl.addLast(20);
    expect(dl.get(0)).toBe(10);
    expect(dl.get(1)).toBe(20);
    expect(() => dl.get(-1 as any)).toThrow(RangeError);
    expect(() => dl.get(2)).toThrow(RangeError);
  });

  test('addAt bounds', () => {
    const dl = new DoublyLinkedList<number>();
    dl.addAt(0, 1); // [1]
    dl.addAt(1, 3); // [1,3]
    dl.addAt(1, 2); // [1,2,3]
    expect(dl.toArray()).toEqual([1, 2, 3]);
    expect(() => dl.addAt(5, 99)).toThrow(RangeError);
  });
});

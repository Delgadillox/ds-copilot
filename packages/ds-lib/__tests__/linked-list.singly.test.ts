import { LinkedList } from '../src';
import { buildLinkedListFromArray } from '../src';

describe('LinkedList (singly)', () => {
  test('addFirst/addLast/iteration', () => {
    const ll = new LinkedList<number>();
    ll.addFirst(2); // [2]
    ll.addFirst(1); // [1,2]
    ll.addLast(3); // [1,2,3]
    expect([...ll]).toEqual([1, 2, 3]);
    expect(ll.toArray()).toEqual([1, 2, 3]);
    expect(ll.size).toBe(3);
  });

  test('removeFirst/removeLast/peek', () => {
    const ll = buildLinkedListFromArray([10, 20, 30]);
    expect(ll.peekFirst()).toBe(10);
    expect(ll.peekLast()).toBe(30);
    expect(ll.removeFirst()).toBe(10); // [20,30]
    expect(ll.removeLast()).toBe(30); // [20]
    expect(ll.removeLast()).toBe(20); // []
    expect(ll.removeLast()).toBeNull();
    expect(ll.peekFirst()).toBeNull();
    expect(ll.peekLast()).toBeNull();
  });

  test('addAt + removeFirst/Last edge', () => {
    const ll = new LinkedList<string>();
    ll.addAt(0, 'a'); // [a]
    ll.addAt(1, 'c'); // [a,c]
    ll.addAt(1, 'b'); // [a,b,c]
    expect(ll.toArray()).toEqual(['a', 'b', 'c']);
    expect(() => ll.addAt(5, 'x')).toThrow(RangeError);
  });

  test('get/set bounds', () => {
    const ll = buildLinkedListFromArray([1, 2, 3]);
    expect(ll.get(1)).toBe(2);
    expect(() => ll.get(-1 as any)).toThrow(RangeError);
    expect(() => ll.get(3)).toThrow(RangeError);
  });

  test('clear/isEmpty', () => {
    const ll = buildLinkedListFromArray([1, 2]);
    expect(ll.isEmpty()).toBe(false);
    ll.clear();
    expect(ll.isEmpty()).toBe(true);
    expect(ll.size).toBe(0);
  });
});

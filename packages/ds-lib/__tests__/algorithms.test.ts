import {
  LinkedList, DoublyLinkedList,
  reverseLinkedList, reverseDoublyLinkedList,
  hasCycle, findCycleStart, __unsafeMakeCycle,
  buildLinkedListFromArray, buildDoublyLinkedListFromArray,
  buildStackFromArray, buildQueueFromArray
} from '../src';

test('reverse singly', () => {
  const ll = buildLinkedListFromArray([1,2,3,4]);
  reverseLinkedList(ll);
  expect(ll.toArray()).toEqual([4,3,2,1]);
});

test('reverse doubly', () => {
  const dl = buildDoublyLinkedListFromArray([1,2,3]);
  reverseDoublyLinkedList(dl);
  expect(dl.toArray()).toEqual([3,2,1]);
});

test('cycle detection + start', () => {
  const ll = buildLinkedListFromArray([10,20,30,40,50]);
  __unsafeMakeCycle(ll, 2); // entry at value 30
  expect(hasCycle(ll)).toBe(true);
  expect(findCycleStart(ll)).toBe(30);
});

test('builders', () => {
  const s = buildStackFromArray([1,2,3]);   // top=3
  const q = buildQueueFromArray(['a','b']); // front='a'
  expect([...s]).toEqual([1,2,3]);
  expect([...q]).toEqual(['a','b']);
});

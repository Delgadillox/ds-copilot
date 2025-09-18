[**@delgadillox/ds-lib**](../../../README.md)

***

[@delgadillox/ds-lib](../../../README.md) / [structures/Queue](../README.md) / Queue

# Class: Queue\<T\>

Defined in: packages/ds-lib/src/structures/Queue.ts:24

A **FIFO queue** built on top of [DoublyLinkedList](../../DoublyLinkedList/classes/DoublyLinkedList.md).

### Complexity (amortized)
- `enqueue` (push at tail): **O(1)**
- `dequeue` (remove from head): **O(1)**
- `peek` (read head): **O(1)**
- Iteration / `print` / `toArray` (via list): **O(n)**

Iteration yields values **from front to back** (head → tail).

## Example

```ts
const q = new Queue<string>();
q.enqueue('a'); q.enqueue('b'); // front='a'
q.peek();       // 'a'
q.dequeue();    // 'a'
q.dequeue();    // 'b'
q.dequeue();    // undefined (empty)
```

## Type Parameters

### T

`T`

Element type stored in the queue.

## Implements

- `Iterable`\<`T`\>

## Constructors

### Constructor

> **new Queue**\<`T`\>(): `Queue`\<`T`\>

#### Returns

`Queue`\<`T`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: packages/ds-lib/src/structures/Queue.ts:29

Number of elements in the queue. O(1).

##### Returns

`number`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Iterator`\<`T`\>

Defined in: packages/ds-lib/src/structures/Queue.ts:60

Returns an iterator from front to back. O(1) per step.

#### Returns

`Iterator`\<`T`\>

#### Example

```ts
for (const v of q) console.log(v);
```

#### Implementation of

`Iterable.[iterator]`

***

### clear()

> **clear**(): `void`

Defined in: packages/ds-lib/src/structures/Queue.ts:43

Removes all elements. O(1).

#### Returns

`void`

#### Example

```ts
q.clear(); q.size; // 0
```

***

### dequeue()

> **dequeue**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/Queue.ts:76

Removes and returns the **front** (head). O(1).

#### Returns

`undefined` \| `T`

The dequeued value, or `undefined` if empty.

***

### enqueue()

> **enqueue**(`value`): `void`

Defined in: packages/ds-lib/src/structures/Queue.ts:68

Adds an element at the **back** (tail). O(1).

#### Parameters

##### value

`T`

Value to enqueue.

#### Returns

`void`

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: packages/ds-lib/src/structures/Queue.ts:34

Whether the queue is empty. O(1).

#### Returns

`boolean`

***

### peek()

> **peek**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/Queue.ts:84

Reads the **front** element without removing it. O(1).

#### Returns

`undefined` \| `T`

The front value, or `undefined` if empty.

***

### print()

> **print**(): `void`

Defined in: packages/ds-lib/src/structures/Queue.ts:51

Prints the queue as `"a <-> b <-> c"`. O(n).

#### Returns

`void`

#### Remarks

Debug helper; not for hot paths in production.

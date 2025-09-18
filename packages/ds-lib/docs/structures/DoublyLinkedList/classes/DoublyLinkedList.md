[**@delgadillox/ds-lib**](../../../README.md)

***

[@delgadillox/ds-lib](../../../README.md) / [structures/DoublyLinkedList](../README.md) / DoublyLinkedList

# Class: DoublyLinkedList\<T\>

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:25

A classic **doubly linked list** (head/tail with `next`/`prev` pointers).

### Complexity (amortized)
- `addFirst` / `removeFirst`: **O(1)**
- `addLast`  / `removeLast`:  **O(1)**
- `addAt(index)` / `get(index)`: **O(n)**
- `toArray` / full iteration: **O(n)**

The list preserves insertion order and iterates **from head to tail**.

## Example

```ts
const dl = new DoublyLinkedList<number>();
dl.addLast(1);        // [1]
dl.addFirst(0);       // [0, 1]
dl.addAt(2, 2);       // [0, 1, 2]
dl.removeFirst();     // returns 0, list = [1, 2]
dl.peekLast();        // 2
console.log([...dl]); // [1, 2]
```

## Type Parameters

### T

`T`

Element type stored in the list.

## Implements

- [`ICollection`](../../../types/interfaces/ICollection.md)\<`T`\>

## Constructors

### Constructor

> **new DoublyLinkedList**\<`T`\>(): `DoublyLinkedList`\<`T`\>

#### Returns

`DoublyLinkedList`\<`T`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:56

Number of elements in the list.

##### Returns

`number`

Current size (O(1)).

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`size`](../../../types/interfaces/ICollection.md#size)

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Iterator`\<`T`\>

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:38

Returns an iterator that yields values **from head to tail**.
Each `next()` call is O(1).

#### Returns

`Iterator`\<`T`\>

#### Example

```ts
const dl = new DoublyLinkedList<number>();
dl.addLast(1); dl.addLast(2);
for (const v of dl) console.log(v); // 1, 2
```

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`[iterator]`](../../../types/interfaces/ICollection.md#iterator)

***

### addAt()

> **addAt**(`index`, `value`): `void`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:148

Inserts a value at a specific **index**.

#### Parameters

##### index

`number`

Position in range `[0, size]`.

##### value

`T`

Value to insert.

#### Returns

`void`

#### Complexity

Time O(n), Space O(1)

#### Throws

If `index` is out of bounds.

#### Example

```ts
// given [0, 2], addAt(1, 1) → [0, 1, 2]
```

***

### addFirst()

> **addFirst**(`value`): `void`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:110

Inserts a value at the **head**.

#### Parameters

##### value

`T`

Value to insert.

#### Returns

`void`

#### Complexity

Time O(1), Space O(1)

#### Example

```ts
dl.addFirst(10); // becomes [10, ...]
```

***

### addLast()

> **addLast**(`value`): `void`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:128

Inserts a value at the **tail**.

#### Parameters

##### value

`T`

Value to insert.

#### Returns

`void`

#### Complexity

Time O(1), Space O(1)

#### Example

```ts
dl.addLast(10); // becomes [..., 10]
```

***

### clear()

> **clear**(): `void`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:75

Removes all elements, resetting head and tail.

#### Returns

`void`

#### Remarks

This is an O(1) operation (pointers are dropped).

#### Example

```ts
dl.clear();
dl.size; // 0
```

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`clear`](../../../types/interfaces/ICollection.md#clear)

***

### get()

> **get**(`index`): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:229

Returns the value at a given index.

#### Parameters

##### index

`number`

Position in range `[0, size - 1]`.

#### Returns

`undefined` \| `T`

The value at `index`.

#### Complexity

Time O(n), Space O(1)

#### Throws

If `index` is out of bounds.

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:64

Whether the list is empty.

#### Returns

`boolean`

`true` if size is 0 (O(1)).

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`isEmpty`](../../../types/interfaces/ICollection.md#isempty)

***

### peekFirst()

> **peekFirst**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:210

Returns the value at the **head** without removing it.

#### Returns

`undefined` \| `T`

The first value, or `undefined` if empty.

***

### peekLast()

> **peekLast**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:218

Returns the value at the **tail** without removing it.

#### Returns

`undefined` \| `T`

The last value, or `undefined` if empty.

***

### print()

> **print**(): `void`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:99

Prints the list as `"a <-> b <-> c"`.

#### Returns

`void`

#### Remarks

Primarily a debugging helper. O(n).

***

### removeFirst()

> **removeFirst**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:175

Removes and returns the value at the **head**.

#### Returns

`undefined` \| `T`

The removed value, or `undefined` if empty.

#### Complexity

Time O(1), Space O(1)

***

### removeLast()

> **removeLast**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:193

Removes and returns the value at the **tail**.

#### Returns

`undefined` \| `T`

The removed value, or `undefined` if empty.

#### Complexity

Time O(1), Space O(1)

***

### toArray()

> **toArray**(): `T`[]

Defined in: packages/ds-lib/src/structures/DoublyLinkedList.ts:85

Materializes the list into a plain array.

#### Returns

`T`[]

Array with the list values in order (O(n)).

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`toArray`](../../../types/interfaces/ICollection.md#toarray)

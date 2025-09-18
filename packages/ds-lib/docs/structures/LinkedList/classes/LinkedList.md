[**@delgadillox/ds-lib**](../../../README.md)

***

[@delgadillox/ds-lib](../../../README.md) / [structures/LinkedList](../README.md) / LinkedList

# Class: LinkedList\<T\>

Defined in: packages/ds-lib/src/structures/LinkedList.ts:25

A classic **singly linked list** (head/tail with `next` pointers).

### Complexity (amortized)
- `addFirst` / `removeFirst`: **O(1)**
- `addLast`: **O(1)**
- `removeLast`: **O(n)** (needs to find the penultimate node)
- `addAt(index)` / `get(index)`: **O(n)**
- `toArray` / full iteration: **O(n)**

Iteration yields values **from head to tail**.

## Example

```ts
const ll = new LinkedList<number>();
ll.addFirst(2);      // [2]
ll.addFirst(1);      // [1, 2]
ll.addLast(3);       // [1, 2, 3]
ll.removeLast();     // returns 3, list = [1, 2]
console.log([...ll]) // [1, 2]
```

## Type Parameters

### T

`T`

Element type stored in the list.

## Implements

- [`ICollection`](../../../types/interfaces/ICollection.md)\<`T`\>

## Constructors

### Constructor

> **new LinkedList**\<`T`\>(): `LinkedList`\<`T`\>

#### Returns

`LinkedList`\<`T`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:55

Number of elements in the list. O(1).

##### Returns

`number`

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`size`](../../../types/interfaces/ICollection.md#size)

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Iterator`\<`T`\>

Defined in: packages/ds-lib/src/structures/LinkedList.ts:38

Returns an iterator that yields values **from head to tail**.
Each `next()` call is O(1).

#### Returns

`Iterator`\<`T`\>

#### Example

```ts
const ll = new LinkedList<number>();
ll.addLast(1); ll.addLast(2);
for (const v of ll) console.log(v); // 1, 2
```

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`[iterator]`](../../../types/interfaces/ICollection.md#iterator)

***

### addAt()

> **addAt**(`index`, `value`): `void`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:140

Inserts a value at a specific **index**. O(n).

#### Parameters

##### index

`number`

Position in range `[0, size]`.

##### value

`T`

Value to insert.

#### Returns

`void`

#### Throws

If `index` is out of bounds.

#### Example

```ts
// given [0, 2], addAt(1, 1) → [0, 1, 2]
```

***

### addFirst()

> **addFirst**(`value`): `void`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:106

Inserts a value at the **head**. O(1).

#### Parameters

##### value

`T`

Value to insert.

#### Returns

`void`

#### Example

```ts
ll.addFirst(10); // becomes [10, ...]
```

***

### addLast()

> **addLast**(`value`): `void`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:121

Inserts a value at the **tail**. O(1).

#### Parameters

##### value

`T`

Value to insert.

#### Returns

`void`

#### Example

```ts
ll.addLast(10); // becomes [..., 10]
```

***

### clear()

> **clear**(): `void`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:73

Removes all elements, resetting head and tail. O(1).

#### Returns

`void`

#### Example

```ts
ll.clear();
ll.size; // 0
```

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`clear`](../../../types/interfaces/ICollection.md#clear)

***

### get()

> **get**(`index`): `null` \| `T`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:228

Returns the value at a given index. O(n).

#### Parameters

##### index

`number`

Position in range `[0, size - 1]`.

#### Returns

`null` \| `T`

The value at `index`, or `null` if not found.

#### Throws

If `index` is out of bounds.

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:63

Whether the list is empty. O(1).

#### Returns

`boolean`

`true` if size is 0.

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`isEmpty`](../../../types/interfaces/ICollection.md#isempty)

***

### peekFirst()

> **peekFirst**(): `null` \| `T`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:210

Returns the value at the **head** without removing it. O(1).

#### Returns

`null` \| `T`

The first value, or `null` if empty.

***

### peekLast()

> **peekLast**(): `null` \| `T`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:218

Returns the value at the **tail** without removing it. O(1).

#### Returns

`null` \| `T`

The last value, or `null` if empty.

***

### print()

> **print**(): `void`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:96

Prints the list as `"a -> b -> c"`. O(n).

#### Returns

`void`

#### Remarks

Debug helper; not intended for production logging hot-paths.

***

### removeFirst()

> **removeFirst**(): `null` \| `T`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:169

Removes and returns the value at the **head**. O(1).

#### Returns

`null` \| `T`

The removed value, or `null` if empty.

***

### removeLast()

> **removeLast**(): `null` \| `T`

Defined in: packages/ds-lib/src/structures/LinkedList.ts:185

Removes and returns the value at the **tail**. **O(n)**.

#### Returns

`null` \| `T`

The removed value, or `null` if empty.

#### Remarks

For constant-time removals at tail, use DoublyLinkedList.

***

### toArray()

> **toArray**(): `T`[]

Defined in: packages/ds-lib/src/structures/LinkedList.ts:82

Materializes the list into a plain array (head → tail).

#### Returns

`T`[]

Array of values (O(n)).

#### Implementation of

[`ICollection`](../../../types/interfaces/ICollection.md).[`toArray`](../../../types/interfaces/ICollection.md#toarray)

[**@delgadillox/ds-lib**](../../../README.md)

***

[@delgadillox/ds-lib](../../../README.md) / [structures/Stack](../README.md) / Stack

# Class: Stack\<T\>

Defined in: packages/ds-lib/src/structures/Stack.ts:26

A **LIFO stack** built on top of [DoublyLinkedList](../../DoublyLinkedList/classes/DoublyLinkedList.md).

Internally, the list's **tail** is used as the stack **top** so that
`push`, `pop`, and `peek` are all constant-time.

### Complexity (amortized)
- `push` (append at tail): **O(1)**
- `pop`  (remove from tail): **O(1)**
- `peek` (read tail): **O(1)**
- Iteration / `print` / `toArray` (via list): **O(n)**

Iteration yields values **from bottom to top** (head → tail).

## Example

```ts
const s = new Stack<number>();
s.push(1); s.push(2); s.push(3); // top=3
s.peek();    // 3
s.pop();     // 3
[...s];      // [1, 2]
```

## Type Parameters

### T

`T`

Element type stored in the stack.

## Implements

- `Iterable`\<`T`\>

## Constructors

### Constructor

> **new Stack**\<`T`\>(): `Stack`\<`T`\>

#### Returns

`Stack`\<`T`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: packages/ds-lib/src/structures/Stack.ts:31

Number of elements in the stack. O(1).

##### Returns

`number`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `Iterator`\<`T`\>

Defined in: packages/ds-lib/src/structures/Stack.ts:62

Returns an iterator from **bottom to top** (head → tail). O(1) per step.

#### Returns

`Iterator`\<`T`\>

#### Example

```ts
for (const v of s) console.log(v);
```

#### Implementation of

`Iterable.[iterator]`

***

### clear()

> **clear**(): `void`

Defined in: packages/ds-lib/src/structures/Stack.ts:45

Removes all elements. O(1).

#### Returns

`void`

#### Example

```ts
s.clear(); s.size; // 0
```

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: packages/ds-lib/src/structures/Stack.ts:36

Whether the stack is empty. O(1).

#### Returns

`boolean`

***

### peek()

> **peek**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/Stack.ts:86

Reads the **top** value without removing it. O(1).

#### Returns

`undefined` \| `T`

The top value, or `undefined` if empty.

***

### pop()

> **pop**(): `undefined` \| `T`

Defined in: packages/ds-lib/src/structures/Stack.ts:78

Removes and returns the **top** value. O(1).

#### Returns

`undefined` \| `T`

The popped value, or `undefined` if empty.

***

### print()

> **print**(): `void`

Defined in: packages/ds-lib/src/structures/Stack.ts:53

Prints the stack (bottom → top) as `"a <-> b <-> c"`. O(n).

#### Returns

`void`

#### Remarks

Debug helper; not intended for hot paths.

***

### push()

> **push**(`value`): `void`

Defined in: packages/ds-lib/src/structures/Stack.ts:70

Pushes a value onto the **top**. O(1).

#### Parameters

##### value

`T`

Value to push.

#### Returns

`void`

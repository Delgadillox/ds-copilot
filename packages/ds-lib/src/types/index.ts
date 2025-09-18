export interface ISinglyNode<T> {
  value: T;
  next: ISinglyNode<T> | null;
}

export interface INode<T> extends ISinglyNode<T> {
  prev: INode<T> | null;
}

export interface ICollection<T> extends Iterable<T> {
  size: number;
  isEmpty(): boolean;
  clear(): void;
  toArray(): T[];
}

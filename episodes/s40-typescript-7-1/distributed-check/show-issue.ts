type Foo<T> = T extends "a" | "b" | "c" ? { known: T } : { unknown: T };

type Bar = Foo<"a" | "b" | "x" | "y">;

type Show<A extends number, B extends A> = `${B} extends ${A}`;

type Issue<A extends number, B extends A> =
    A extends B ?
        never :
        Show<A, B>;

export type UhOh = Issue<0 | 1, 0>;

export const proof: UhOh = "0 extends 1";

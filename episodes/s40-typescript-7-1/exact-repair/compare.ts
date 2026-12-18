import type { ExactProve } from "./exact-prove.js";
import type { ExactLoose } from "./exact-loose.js";
import type { ExactWrapped } from "./exact-wrapped.js";

type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

type Plain = { id: number; name: string };
type Shape = { kind: "a"; a: number } | { kind: "b"; b: string };
type OnlyA = { kind: "a"; a: number };
type Mixed = { kind: "a"; a: number; b: string };

type PlainProve = ExactProve<Plain, Plain>;
type PlainLoose = ExactLoose<Plain, Plain>;
type PlainWrapped = ExactWrapped<Plain, Plain>;

type ShapeProve = ExactProve<Shape, OnlyA>;
type ShapeLoose = ExactLoose<Shape, OnlyA>;
type ShapeWrapped = ExactWrapped<Shape, OnlyA>;

type NeverProve = ExactProve<never, never>;
type NeverLoose = ExactLoose<never, never>;
type NeverWrapped = ExactWrapped<never, never>;

type MixedProve = Mixed extends ExactProve<Shape, Mixed> ? true : false;
type MixedLoose = Mixed extends ExactLoose<Shape, Mixed> ? true : false;
type MixedWrapped = Mixed extends ExactWrapped<Shape, Mixed> ? true : false;

export type Tests = [
  Expect<Equal<PlainProve, PlainLoose>>,
  Expect<Equal<PlainProve, PlainWrapped>>,
  Expect<Equal<ShapeProve, ShapeLoose>>,
  Expect<Equal<Equal<ShapeProve, ShapeWrapped>, false>>,
  Expect<Equal<NeverProve, never>>,
  Expect<Equal<NeverLoose, never>>,
  Expect<Equal<NeverWrapped, never>>,
  Expect<Equal<MixedProve, false>>,
  Expect<Equal<MixedLoose, false>>,
  Expect<Equal<MixedWrapped, true>>,
];

type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type KeysOfUnion<T> = T extends T ? keyof T : never;

export type Exact<P, I extends P> = P extends Builtin
  ? P
  : P & { [K in keyof P]: Exact<P[K], I[K]> } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

type User = { id: number; name: string };

function fromPartial<I extends Exact<User, I>>(input: I): User {
  return { id: input.id, name: input.name };
}

console.log(fromPartial({ id: 1, name: "Ada" }));

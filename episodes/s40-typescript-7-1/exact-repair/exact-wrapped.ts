type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type KeysOfUnion<T> = T extends T ? keyof T : never;

export type ExactWrapped<P, I extends P> = [P] extends [Builtin]
  ? P
  : P & { [K in keyof P]: ExactWrapped<P[K], I[K]> } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type KeysOfUnion<T> = T extends T ? keyof T : never;

export type ExactLoose<P, I> = P extends Builtin
  ? P
  : P & { [K in keyof P]: ExactLoose<P[K], K extends keyof I ? I[K] : never> } & {
      [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
    };

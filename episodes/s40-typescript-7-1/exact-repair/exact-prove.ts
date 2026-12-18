type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type KeysOfUnion<T> = T extends T ? keyof T : never;

export type ExactProve<P, I extends P> = P extends Builtin
  ? P
  : P & {
      [K in keyof P]: K extends keyof I
        ? I[K] extends P[K]
          ? ExactProve<P[K], I[K]>
          : P[K]
        : P[K];
    } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

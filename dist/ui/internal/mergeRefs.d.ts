import type { Ref, RefCallback } from "react";
export declare function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T>;

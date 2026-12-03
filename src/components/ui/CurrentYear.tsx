"use client";

import { useSyncExternalStore } from "react";

type Props = {
  publishedYear: number;
};

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

export function CurrentYear({ publishedYear }: Props) {
  return useSyncExternalStore(subscribe, getYear, () => publishedYear);
}

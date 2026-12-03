"use client";

import { useSyncExternalStore } from "react";

type Props = {
  buildYear: number;
};

function subscribe() {
  return () => {};
}

function getYear() {
  return new Date().getFullYear();
}

export function CurrentYear({ buildYear }: Props) {
  return useSyncExternalStore(subscribe, getYear, () => buildYear);
}

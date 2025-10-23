import React from "react";
type Entry = React.ReactNode | (() => React.ReactNode);
const areas: Record<string, Entry[]> = {};

export function registerToArea(area: string, entry: Entry) {
  (areas[area] ??= []).push(entry);
}
export function getAreaEntries(area: string) {
  return (areas[area] ?? []).map((e) => (typeof e === "function" ? e() : e));
}
export function clearAreas() {
  Object.keys(areas).forEach(k => (areas[k] = []));
}

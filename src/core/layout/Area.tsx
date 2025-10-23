"use client";
import React from "react";
import { getAreaEntries } from "./regionRegistry";
export default function Area({ name }: { name: string }) {
  return <>{getAreaEntries(name).map((n, i) => <React.Fragment key={i}>{n}</React.Fragment>)}</>;
}

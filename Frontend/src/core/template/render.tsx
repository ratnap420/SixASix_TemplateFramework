"use client";
import { reactEngine } from "./reactEngine";
import type { RenderInput } from "./engine";

export function renderTemplate(input: RenderInput) {
  return reactEngine.render(input);
}

"use client";
import React from "react";
import type { TemplateEngine, RenderInput } from "./engine";

export class ReactEngine implements TemplateEngine {
  render({ layout: Layout, slots = {}, props = {} }: RenderInput) {
    return <Layout {...props} slots={slots} />;
  }
}

export const reactEngine = new ReactEngine();

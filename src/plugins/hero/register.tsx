"use client";
import { registerToArea } from "@/core/layout/regionRegistry";
import { REGIONS } from "@/themes/default/layout/regions";
import Hero from "./Hero";

registerToArea(REGIONS.main, <Hero />);

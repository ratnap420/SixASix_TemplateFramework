"use client";
import { registerToArea } from "@/core/layout/regionRegistry";
import { REGIONS } from "@/themes/default/layout/regions";
import ProductGrid from "./ProductGrid";

registerToArea(REGIONS.main, <ProductGrid />);
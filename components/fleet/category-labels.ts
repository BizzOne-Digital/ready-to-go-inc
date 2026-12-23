import type { VehicleCategory } from "@/types";

// Kept apart from data/vehicles.ts so client components do not bundle the whole fleet.
export const categoryLabels: Record<VehicleCategory, string> = {
  sedan: "Executive Sedans",
  suv: "Luxury SUVs",
  sprinter: "Premium Sprinter Vans",
  limousine: "Executive Limousines",
};

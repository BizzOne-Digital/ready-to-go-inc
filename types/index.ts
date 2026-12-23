import type { StaticImageData } from "next/image";

export type VehicleCategory = "sedan" | "suv" | "sprinter" | "limousine";

export type ServiceSlug =
  | "corporate-roadshows"
  | "airport-transfers"
  | "nights-on-the-town"
  | "hamptons-weddings";

export interface VehicleImage {
  /** A static import from data/images.ts, or an https://images.unsplash.com URL. */
  src: StaticImageData | string;
  alt: string;
}

export interface Vehicle {
  slug: string;
  name: string;
  category: VehicleCategory;
  summary: string;
  description: string;
  /** First image is used on cards. */
  images: [VehicleImage, ...VehicleImage[]];
  services: ServiceSlug[];
  /** Fill in only once confirmed by the client. Empty values show as "Confirmed with your quote". */
  passengers?: number;
  luggage?: number;
  amenities?: string[];
  /** Appears on the homepage. */
  featured?: boolean;
  /** Sample entries carry a visible label and are kept out of search engines. */
  isSample?: boolean;
}

/** The part of a vehicle that client components need. */
export type VehicleSummary = Pick<
  Vehicle,
  "slug" | "name" | "category" | "summary" | "passengers" | "isSample"
> & { image: VehicleImage };

export interface Service {
  slug: ServiceSlug;
  title: string;
  description: string;
  image: VehicleImage;
}

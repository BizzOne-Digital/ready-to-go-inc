import type { Vehicle, VehicleCategory, VehicleSummary } from "@/types";
import { images } from "./images";

const gallery: Record<VehicleCategory, Vehicle["images"]> = {
  sedan: [
    { src: images.fleetSedan, alt: "Black executive sedan in a dark studio, front three-quarter view" },
    { src: images.interiorSedan, alt: "Black leather rear cabin of an executive sedan" },
    { src: images.detailSedan, alt: "Close view of a black sedan's headlight and wheel" },
  ],
  suv: [
    { src: images.fleetSuv, alt: "Black luxury SUV in a dark studio, front three-quarter view" },
    { src: images.interiorSuv, alt: "Black leather captain's chairs in a luxury SUV cabin" },
    { src: images.detailSuv, alt: "Close view of a black SUV's front corner and headlight" },
  ],
  sprinter: [
    { src: images.fleetSprinter, alt: "Black high-roof executive van in a dark studio" },
    { src: images.interiorSprinter, alt: "Facing leather seats inside an executive van" },
    { src: images.detailSprinter, alt: "Black executive van with its side door open and cabin lit" },
  ],
  limousine: [
    { src: images.fleetLimousine, alt: "Black stretch limousine in a dark studio, front three-quarter view" },
    { src: images.interiorLimousine, alt: "Leather bench seating with soft lighting inside a limousine" },
    { src: images.detailLimousine, alt: "Side profile of a black limousine with long reflections" },
  ],
};

/**
 * SAMPLE LISTINGS. Replace with the client's confirmed fleet.
 * See "Managing the fleet" in README.md.
 */
export const vehicles: Vehicle[] = [
  {
    slug: "executive-sedan-sample-01",
    name: "Executive Sedan 01",
    category: "sedan",
    summary: "A composed, quiet cabin for executives and couples.",
    description:
      "The classic choice for business travel. A discreet black sedan suited to meetings, airport runs, and evenings when arriving well matters.",
    images: gallery.sedan,
    services: ["corporate-roadshows", "airport-transfers", "nights-on-the-town"],
    featured: true,
    isSample: true,
  },
  {
    slug: "luxury-suv-sample-01",
    name: "Luxury SUV 01",
    category: "suv",
    summary: "Commanding presence with generous room for people and luggage.",
    description:
      "A full-size black SUV for clients who want extra space without giving up refinement. Well suited to family travel, airport transfers, and trips out east.",
    images: gallery.suv,
    services: ["corporate-roadshows", "airport-transfers", "hamptons-weddings"],
    featured: true,
    isSample: true,
  },
  {
    slug: "premium-sprinter-sample-01",
    name: "Premium Sprinter 01",
    category: "sprinter",
    summary: "Group travel that keeps everyone together and at ease.",
    description:
      "An executive van for teams, wedding parties, and private groups. One vehicle, one schedule, and room to talk along the way.",
    images: gallery.sprinter,
    services: ["corporate-roadshows", "airport-transfers", "hamptons-weddings"],
    featured: true,
    isSample: true,
  },
  {
    slug: "executive-limousine-sample-01",
    name: "Executive Limousine 01",
    category: "limousine",
    summary: "The formal arrival, reserved for occasions that call for it.",
    description:
      "A traditional black limousine for weddings, galas, and landmark evenings. Made for entrances, photographs, and time together on the way.",
    images: gallery.limousine,
    services: ["nights-on-the-town", "hamptons-weddings"],
    featured: true,
    isSample: true,
  },
  {
    slug: "executive-sedan-sample-02",
    name: "Executive Sedan 02",
    category: "sedan",
    summary: "Understated point-to-point travel across the city.",
    description:
      "A black executive sedan for direct transfers and single-client itineraries, with the privacy to take a call or simply rest.",
    images: gallery.sedan,
    services: ["corporate-roadshows", "airport-transfers"],
    isSample: true,
  },
  {
    slug: "luxury-suv-sample-02",
    name: "Luxury SUV 02",
    category: "suv",
    summary: "Space and comfort for longer journeys beyond the city.",
    description:
      "A black luxury SUV for weekend departures and evening events, with an easy step in and a clear view out.",
    images: gallery.suv,
    services: ["airport-transfers", "nights-on-the-town", "hamptons-weddings"],
    isSample: true,
  },
  {
    slug: "premium-sprinter-sample-02",
    name: "Premium Sprinter 02",
    category: "sprinter",
    summary: "A dedicated vehicle for guest shuttles and team itineraries.",
    description:
      "An executive van for coordinated group movements, from wedding guest transfers to full-day corporate programs.",
    images: gallery.sprinter,
    services: ["corporate-roadshows", "hamptons-weddings"],
    isSample: true,
  },
  {
    slug: "executive-limousine-sample-02",
    name: "Executive Limousine 02",
    category: "limousine",
    summary: "Evening travel with a sense of occasion.",
    description:
      "A black limousine for celebrations and nights out, with your chauffeur on hand from first stop to last.",
    images: gallery.limousine,
    services: ["nights-on-the-town", "hamptons-weddings"],
    isSample: true,
  },
];

export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);

export const toSummary = (v: Vehicle): VehicleSummary => ({
  slug: v.slug,
  name: v.name,
  category: v.category,
  summary: v.summary,
  passengers: v.passengers,
  isSample: v.isSample,
  image: v.images[0],
});

/** Same category first, then vehicles that share a service. */
export function getRelatedVehicles(vehicle: Vehicle, limit = 3) {
  const score = (v: Vehicle) =>
    (v.category === vehicle.category ? 10 : 0) +
    v.services.filter((s) => vehicle.services.includes(s)).length;
  return vehicles
    .filter((v) => v.slug !== vehicle.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

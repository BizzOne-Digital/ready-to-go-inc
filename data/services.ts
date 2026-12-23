import type { Service } from "@/types";
import { images } from "./images";

export const services: Service[] = [
  {
    slug: "corporate-roadshows",
    title: "Corporate Roadshows",
    description: "Multi-stop itineraries kept on schedule, with a quiet cabin between meetings.",
    image: { src: images.serviceCorporate, alt: "Business executive in a navy suit beside a black sedan among Manhattan office towers" },
  },
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    description: "Composed arrivals and departures, planned around your flight and your luggage.",
    image: { src: images.serviceAirport, alt: "Black sedan waiting beside a jet at sunset" },
  },
  {
    slug: "nights-on-the-town",
    title: "Nights on the Town",
    description: "Dinner, theater, and events with a chauffeur ready whenever you are.",
    image: { src: images.serviceNight, alt: "Chauffeur holding a car door as a couple in evening wear arrives at a lit theater entrance" },
  },
  {
    slug: "hamptons-weddings",
    title: "Hamptons Weddings",
    description: "Graceful transportation for couples, families, and guests on the East End.",
    image: { src: images.serviceWedding, alt: "White wedding tent and hydrangeas at a Hamptons estate at dusk" },
  },
];

"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { VehicleImage } from "@/types";
import { SampleBadge } from "./sample-badge";

export function VehicleGallery({ images, name, isSample }: { images: VehicleImage[]; name: string; isSample?: boolean }) {
  const [active, setActive] = useState(0);
  // Load the main photo first; the others are fetched once a visitor asks for them.
  const [opened, setOpened] = useState<number[]>([0]);
  const select = (i: number) => {
    setActive(i);
    setOpened((list) => (list.includes(i) ? list : [...list, i]));
  };

  return (
    <div role="group" aria-label={`${name} photos`}>
      <div className="relative aspect-8/5 overflow-hidden bg-black">
        {isSample && <SampleBadge />}
        {images.map((image, i) =>
          opened.includes(i) ? (
            <Image
              key={i}
              src={image.src}
              alt={image.alt}
              aria-hidden={i !== active}
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn("object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")}
            />
          ) : null,
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((image, i) => (
            <button
              key={i}
              type="button"
              onClick={() => select(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={cn(
                "relative aspect-8/5 overflow-hidden border transition-[border-color,opacity] duration-300",
                i === active ? "border-gold" : "border-white/20 opacity-65 hover:opacity-100",
              )}
            >
              <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  text: string;
  image?: StaticImageData;
  /** Object position classes that keep the subject in frame. */
  imagePosition?: string;
  children?: ReactNode;
}

/** Banner for interior pages. The photo is decorative; the heading carries the meaning. */
export function PageHero({ title, text, image, imagePosition = "object-[70%_center]", children }: PageHeroProps) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-black text-white">
      {image && (
        <>
          <Image src={image} alt="" fill preload fetchPriority="high" sizes="100vw" className={`-z-20 object-cover ${imagePosition}`} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-black/60 lg:bg-transparent lg:bg-linear-to-r lg:from-black/90 lg:via-black/45 lg:to-transparent" />
        </>
      )}
      <div className={`container-page flex flex-col justify-end ${image ? "min-h-[24rem] py-14 md:min-h-[30rem] md:py-20" : "py-14 md:py-20"}`}>
        <span aria-hidden className="rule-draw mb-6 block h-0.5 w-14 bg-gold" />
        <h1 className="display-1 max-w-[15ch]">
          <span className="hero-line"><span>{title}</span></span>
        </h1>
        <p className="hero-rise mt-5 max-w-[42ch] text-lg leading-relaxed text-white/85" style={{ "--delay": "0.2s" } as React.CSSProperties}>{text}</p>
        {children}
      </div>
    </section>
  );
}

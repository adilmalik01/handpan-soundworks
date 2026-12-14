"use client";

import Image from "next/image";

export function ScrollRotatePan({
  src = "/images/mg/scroll-pan.png",
  alt = "Handpan",
}: {
  src?: string;
  alt?: string;
}) {
  return (
    <section
      className="relative flex h-[40vh] items-center justify-center overflow-hidden bg-black px-5"
      aria-label={alt}
    >
      <div
        className="relative h-[78%]"
        style={{ aspectRatio: "830 / 477", width: "auto", maxWidth: "min(720px, 88vw)" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="720px"
          className="object-contain object-center"
          style={{ background: "transparent" }}
        />
      </div>
    </section>
  );
}

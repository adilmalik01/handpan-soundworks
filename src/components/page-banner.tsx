import Image from "next/image";

export function PageBanner({
  title,
  lead,
  image,
  eyebrow,
}: {
  title: string;
  lead?: string;
  image: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="scale-105 object-cover transition-transform duration-[1.4s] ease-out motion-reduce:scale-100 motion-reduce:transition-none"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,166,35,0.2),transparent_42%)]" />
      <div className="relative mx-auto flex min-h-[44vh] w-full max-w-[1200px] flex-col justify-end px-5 pb-12 pt-28 md:min-h-[52vh] md:px-8 md:pb-16 md:pt-32">
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.08] tracking-tight">
          {title}
        </h1>
        <span className="mt-4 block h-[3px] w-14 rounded-full bg-amber" aria-hidden />
        {lead ? (
          <p className="mt-5 max-w-2xl text-[16px] leading-8 text-white/82 md:text-[17px]">{lead}</p>
        ) : null}
      </div>
    </section>
  );
}

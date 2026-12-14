import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-amber">404</p>
        <h1 className="mt-3 text-4xl font-semibold">This page is not in the catalogue.</h1>
        <p className="mt-2 text-white/60">这一页不在目录里。</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/en" className="rounded-md bg-amber px-4 py-2 font-semibold text-white">
            English
          </Link>
          <Link href="/zh" className="rounded-md border border-white/20 px-4 py-2">
            中文
          </Link>
        </div>
      </div>
    </main>
  );
}

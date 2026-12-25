import Link from "next/link";

export default function NotFound() {
  return (
    <section className="w90 my-20 flex flex-col items-center justify-center rounded-2xl border border-border bg-card/80 px-6 py-16 text-center backdrop-blur-md">
      <h1 className="text-gradient text-8xl font-bold tracking-tight sm:text-9xl">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
        Page not found
      </h2>

      <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
        It looks like you took a wrong turn. Head back to the portfolio home
        page.
      </p>

      <Link
        href="/"
        className="bg-brand-gradient mt-8 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 glow-cyan"
      >
        Back to Home
      </Link>
    </section>
  );
}

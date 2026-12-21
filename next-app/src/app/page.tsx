import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-6 py-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Daily Stock Analysis</h1>
        <p className="mt-2 text-neutral-600">English decision dashboard and screening workspace.</p>
      </header>
      <nav className="flex flex-wrap gap-3 text-sm">
        <Link className="rounded border px-3 py-2 hover:bg-neutral-50" href="/login">
          Login
        </Link>
        <Link className="rounded border px-3 py-2 hover:bg-neutral-50" href="/screening">
          Screening
        </Link>
        <Link className="rounded border px-3 py-2 hover:bg-neutral-50" href="/portfolio">
          Portfolio
        </Link>
        <Link className="rounded border px-3 py-2 hover:bg-neutral-50" href="/chat">
          Chat
        </Link>
      </nav>
    </main>
  );
}
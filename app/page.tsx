import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-bold">Аврора — генератор звітів</h1>
      <div className="flex gap-3">
        <Link className="rounded bg-black px-4 py-2 text-white" href="/reports">
          Створити звіт
        </Link>
        <Link className="rounded border border-black px-4 py-2" href="/archive">
          Архів звітів
        </Link>
      </div>
    </main>
  );
}

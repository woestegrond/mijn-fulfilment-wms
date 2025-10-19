
async function fetcher(path: string) {
  const base = process.env.NEXT_PUBLIC_API_BASE;
  const res = await fetch(`${base}${path}`, { cache: "no-store" });
  return res.json();
}

export default async function Home() {
  let health: any = { ok: false };
  try { health = await fetcher("/health"); } catch {}
  return (
    <main className="p-6 space-y-6">
      <h1 className="text-3xl font-semibold">Mijn-Fulfilment WMS</h1>
      <div className="rounded-2xl p-4 shadow bg-white">
        <div className="font-medium">API status: {health?.ok ? "OK" : "Offline"}</div>
      </div>
      <p className="text-gray-600">Welkom! Pas NEXT_PUBLIC_API_BASE aan in Render → Settings.</p>
    </main>
  );
}

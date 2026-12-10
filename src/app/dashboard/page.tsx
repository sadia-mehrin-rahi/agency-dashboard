"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getClients } from "@/lib/api";
import { Client } from "@/types/client";
import ClientCard from "@/components/dashboard/ClientCard";
import CardSkeleton from "@/components/ui/Skeleton";

export default function DashboardPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    getClients()
      .then((data) => {
        if (!ignore) setClients(data.users);
      })
      .catch(() => {
        if (!ignore) setError("Couldn't load clients. Check your connection and try again.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // if the component unmounts before the request finishes, skip the state update
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  function retry() {
    setLoading(true);
    setError("");
    setReloadKey((k) => k + 1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Pixel<span className="text-indigo-600">nest</span>
          </Link>
          <span className="text-sm text-gray-500">Client Dashboard</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Clients</h1>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={retry}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && clients.length === 0 && (
          <p className="text-center text-gray-500 py-16">No clients found.</p>
        )}

        {!loading && !error && clients.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {clients.map((c) => (
              <ClientCard key={c.id} client={c} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
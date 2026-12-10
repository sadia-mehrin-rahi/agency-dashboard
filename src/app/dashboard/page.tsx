"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getClients } from "@/lib/api";
import { useDebounce } from "@/lib/useDebounce";
import { Client } from "@/types/client";
import ClientCard from "@/components/dashboard/ClientCard";
import SearchBar from "@/components/dashboard/SearchBar";
import Pagination from "@/components/dashboard/Pagination";
import CardSkeleton from "@/components/ui/Skeleton";

const PER_PAGE = 9;

type Result = {
  key: string;
  clients: Client[];
  total: number;
  error: string;
};

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const debouncedSearch = useDebounce(search);

  // remembers which request the current data belongs to
  const [result, setResult] = useState<Result>({
    key: "",
    clients: [],
    total: 0,
    error: "",
  });

  const requestKey = `${debouncedSearch}|${page}|${reloadKey}`;
  const loading = result.key !== requestKey;
  const { clients, total, error } = result;

  useEffect(() => {
    let ignore = false;

    getClients(debouncedSearch, page, PER_PAGE)
      .then((data) => {
        if (ignore) return;
        setResult({ key: requestKey, clients: data.users, total: data.total, error: "" });
      })
      .catch(() => {
        if (ignore) return;
        setResult({
          key: requestKey,
          clients: [],
          total: 0,
          error: "Couldn't load clients. Check your connection and try again.",
        });
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, page, reloadKey, requestKey]);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1); // new search should start from the first page
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalPages = Math.ceil(total / PER_PAGE);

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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Clients</h1>
            {!loading && !error && (
              <p className="text-sm text-gray-500">{total} total</p>
            )}
          </div>
          <SearchBar value={search} onChange={handleSearch} />
        </div>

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
              onClick={() => setReloadKey((k) => k + 1)}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && clients.length === 0 && (
          <p className="text-center text-gray-500 py-16">
            {debouncedSearch
              ? `No clients match "${debouncedSearch}".`
              : "No clients found."}
          </p>
        )}

        {!loading && !error && clients.length > 0 && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {clients.map((c) => (
                <ClientCard key={c.id} client={c} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}
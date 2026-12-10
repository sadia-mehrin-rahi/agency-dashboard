"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getClients } from "@/lib/api";
import { useDebounce } from "@/lib/useDebounce";
import { useStore } from "@/store/useStore";
import { Client } from "@/types/client";
import ClientCard from "@/components/dashboard/ClientCard";
import SearchBar from "@/components/dashboard/SearchBar";
import Pagination from "@/components/dashboard/Pagination";
import ThemeToggle from "@/components/dashboard/ThemeToggle";
import CardSkeleton from "@/components/ui/Skeleton";

const PER_PAGE = 9;

type Result = {
  key: string;
  clients: Client[];
  total: number;
  error: string;
};

export default function DashboardPage() {
  const [view, setView] = useState<"all" | "favorites">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const debouncedSearch = useDebounce(search);
  const favorites = useStore((s) => s.favorites);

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

  const tabClass = (active: boolean) =>
    `px-4 py-2 text-sm rounded-lg ${
      active
        ? "bg-indigo-600 text-white"
        : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Pixel<span className="text-indigo-600">nest</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm text-gray-500 dark:text-gray-400">
              Client Dashboard
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          <button onClick={() => setView("all")} className={tabClass(view === "all")}>
            All clients
          </button>
          <button
            onClick={() => setView("favorites")}
            className={tabClass(view === "favorites")}
          >
            ★ Favorites
          </button>
        </div>

        {view === "favorites" &&
          (favorites.length === 0 ? (
            <p className="text-center text-gray-500 py-16">
              No favorites yet. Tap the star on a client to save them here.
            </p>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">{favorites.length} saved</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {favorites.map((c) => (
                  <ClientCard key={c.id} client={c} />
                ))}
              </div>
            </>
          ))}

        {view === "all" && (
          <>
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
          </>
        )}
      </main>
    </div>
  );
}
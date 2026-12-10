"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useStore } from "@/store/useStore";
import { Client } from "@/types/client";

export default function ClientCard({ client }: { client: Client }) {
  const isFav = useStore((s) => s.favorites.some((f) => f.id === client.id));
  const toggleFavorite = useStore((s) => s.toggleFavorite);

  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <Image
          src={client.image}
          alt={client.firstName}
          width={56}
          height={56}
          className="rounded-full bg-gray-100 dark:bg-gray-800"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold truncate">
            {client.firstName} {client.lastName}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {client.email}
          </p>
        </div>
        <button
          onClick={() => toggleFavorite(client)}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          className="p-1 shrink-0"
        >
          <Star
            size={20}
            className={
              isFav
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300 dark:text-gray-600 hover:text-yellow-400"
            }
          />
        </button>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-sm">
        <p className="font-medium text-gray-800 dark:text-gray-200">
          {client.company.name}
        </p>
        <p className="text-gray-500 dark:text-gray-400">{client.company.title}</p>
      </div>
    </div>
  );
}
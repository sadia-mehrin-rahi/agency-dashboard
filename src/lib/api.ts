import { ClientsResponse } from "@/types/client";

export async function getClients(q = "", page = 1, limit = 9) {
  const skip = (page - 1) * limit;
  const url = q
    ? `https://dummyjson.com/users/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch clients");
  return (await res.json()) as ClientsResponse;
}
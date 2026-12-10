import Image from "next/image";
import { Client } from "@/types/client";

export default function ClientCard({ client }: { client: Client }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <Image
          src={client.image}
          alt={client.firstName}
          width={56}
          height={56}
          className="rounded-full bg-gray-100"
        />
        <div className="min-w-0">
          <h3 className="font-semibold truncate">
            {client.firstName} {client.lastName}
          </h3>
          <p className="text-sm text-gray-500 truncate">{client.email}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 text-sm">
        <p className="font-medium text-gray-800">{client.company.name}</p>
        <p className="text-gray-500">{client.company.title}</p>
      </div>
    </div>
  );
}
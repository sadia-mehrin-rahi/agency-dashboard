import Link from "next/link";

const stats = [
  { value: "120+", label: "Projects" },
  { value: "40+", label: "Clients" },
  { value: "5 yrs", label: "Experience" },
];

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20 md:py-28 text-center">
      <span className="inline-block text-xs font-medium text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full mb-5">
        Design · Development · Growth
      </span>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl mx-auto">
        We build websites that actually bring in clients
      </h1>

      <p className="mt-5 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
        A small team of designers and developers helping startups launch fast,
        look good and grow online.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="#contact"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Start a project
        </a>
        <Link
          href="/dashboard"
          className="border border-gray-300 dark:border-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          View dashboard
        </Link>
      </div>

      <div className="mt-14 grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
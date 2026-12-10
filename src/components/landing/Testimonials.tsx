const reviews = [
  {
    name: "Rafiq Ahmed",
    role: "Founder, ShopEase",
    text: "They rebuilt our store in three weeks. Page speed went up and so did our sales. Communication was easy the whole way.",
  },
  {
    name: "Nusrat Jahan",
    role: "Marketing Lead, Brightpath",
    text: "The new landing page finally looks like us. We started getting more demo requests within the first month.",
  },
  {
    name: "Daniel Weber",
    role: "CEO, Loopwise GmbH",
    text: "Reliable team, clear updates and clean code. We've kept working with them on every new feature since.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold">What our clients say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <p className="text-yellow-500 mb-3">★★★★★</p>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-5">“{r.text}”</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-semibold flex items-center justify-center">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-medium text-sm">{r.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Palette, Code2, Search, ShoppingCart, Bot, Megaphone } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Clean, user-friendly interfaces designed around how your customers actually use the product.",
  },
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, responsive websites and web apps built with React, Next.js and modern tools.",
  },
  {
    icon: Search,
    title: "SEO",
    desc: "Technical and on-page SEO so the right people can find you on Google.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    desc: "Online stores that are easy to manage and simple for customers to buy from.",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Small automations that save your team hours of repetitive work every week.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Campaigns and content that turn visitors into paying customers.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">What we do</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Everything you need to grow online
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white dark:bg-gray-950 p-6 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition"
            >
              <div className="w-11 h-11 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
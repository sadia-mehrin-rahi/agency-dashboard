export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400">
        <p>
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            Pixel<span className="text-indigo-600">nest</span>
          </span>{" "}
          © 2026
        </p>
        <p>Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
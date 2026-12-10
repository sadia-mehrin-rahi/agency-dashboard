type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

const btn =
  "px-4 py-2 text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed";

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <button onClick={() => onChange(page - 1)} disabled={page === 1} className={btn}>
        ← Prev
      </button>

      <span className="text-sm text-gray-600 dark:text-gray-400">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={btn}
      >
        Next →
      </button>
    </div>
  );
}
// Pagination — ควบคุม page จาก pagination object ใน Response
export default function Pagination({ pagination, page, setPage }) {
  if (!pagination) return null;
  const { total_pages } = pagination;

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        className="btn btn-sm btn-ghost"
        disabled={page <= 1}
        onClick={() => setPage(page - 1)}
      >
        ‹ ก่อนหน้า
      </button>

      {Array.from({ length: total_pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          className={`btn btn-sm ${p === page ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}

      <button
        className="btn btn-sm btn-ghost"
        disabled={page >= total_pages}
        onClick={() => setPage(page + 1)}
      >
        ถัดไป ›
      </button>
    </div>
  );
}

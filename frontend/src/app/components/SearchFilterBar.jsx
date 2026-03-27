import { useState, useEffect } from "react";

const SORT_OPTIONS = [
  { value: "",               label: "เรียงลำดับ" },
  { value: "u.first_name",  label: "ชื่อ (A→Z)" },
  { value: "u.last_name",   label: "นามสกุล (A→Z)" },
  { value: "u.age",         label: "อายุ" },
  { value: "u.created_at",  label: "วันที่สมัคร" },
  { value: "d.name",        label: "แผนก" },
];

const GENDER_OPTIONS = [
  { value: "",            label: "ทุกเพศ" },
  { value: "male",        label: "ชาย" },
  { value: "female",      label: "หญิง" },
  { value: "unspecified", label: "ไม่ระบุ" },
];

export default function SearchFilterBar({ departments, filters, onFilter }) {
  const [searchInput, setSearchInput] = useState(filters.search);

  // Debounce search ≥ 300ms
  useEffect(() => {
    const t = setTimeout(() => onFilter("search", searchInput), 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* Search */}
      <input
        type="text"
        placeholder="ค้นหาชื่อ / นามสกุล / อีเมล..."
        className="input input-bordered input-sm flex-1 min-w-48"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      {/* Filter เพศ */}
      <select
        className="select select-bordered select-sm"
        value={filters.gender}
        onChange={(e) => onFilter("gender", e.target.value)}
      >
        {GENDER_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {/* Filter แผนก */}
      <select
        className="select select-bordered select-sm"
        value={filters.departmentId}
        onChange={(e) => onFilter("departmentId", e.target.value)}
      >
        <option value="">ทุกแผนก</option>
        {departments.map((d) => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        className="select select-bordered select-sm"
        value={filters.sort}
        onChange={(e) => onFilter("sort", e.target.value)}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
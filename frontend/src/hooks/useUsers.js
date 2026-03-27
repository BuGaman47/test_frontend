import { useState, useEffect, useCallback } from "react";
import { getUsers } from "../services/api";

export function useUsers() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // ── params state ──────────────────────────────────────────
  const [page, setPage]               = useState(1);
  const [search, setSearch]           = useState("");      // debounced value
  const [gender, setGender]           = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [sort, setSort]               = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getUsers({ page, limit: 10, search, gender, department_id: departmentId, sort });
      setData(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, gender, departmentId, sort]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  // เมื่อ filter/sort เปลี่ยน → reset page กลับ 1
  const handleFilter = (key, value) => {
    setPage(1);
    if (key === "search")       setSearch(value);
    if (key === "gender")       setGender(value);
    if (key === "departmentId") setDepartmentId(value);
    if (key === "sort")         setSort(value);
  };

  return {
    data, loading, error,
    page, setPage,
    search, gender, departmentId, sort,
    handleFilter,
    refetch: fetchUsers,
  };
}
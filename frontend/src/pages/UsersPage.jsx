import { useState } from "react";
import { useUsers }       from "../hooks/useUsers";
import { useDepartments } from "../hooks/useDepartments";
import { deleteUser }     from "../services/api";
import UserTable          from "../app/components/UserTable";
import UserDetail         from "../app/components/UserDetail";
import Pagination         from "../app/components/Pagination";
import SearchFilterBar    from "../app/components/SearchFilterBar";
import UserFormModal      from "../app/components/UserFormModal";

export default function UsersPage() {
  const {
    data, loading, error,
    page, setPage,
    search, gender, departmentId, sort,
    handleFilter, refetch,
  } = useUsers();

  const { departments } = useDepartments();

  const [selectedId, setSelectedId] = useState(null);   // detail modal
  const [formUser,   setFormUser]   = useState(undefined); // undefined=ปิด, null=add, obj=edit
  const [deleting,   setDeleting]   = useState(null);

  const handleDelete = async (id) => {
    if (!confirm("ยืนยันลบผู้ใช้นี้?")) return;
    setDeleting(id);
    try {
      await deleteUser(id);
      refetch();
    } catch (e) {
      alert(e.message);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">รายการผู้ใช้</h1>
          <p className="text-sm text-base-content/50 mt-0.5">
            {data?.pagination?.total_records ?? "—"} รายการ
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setFormUser(null)}>
          + เพิ่มผู้ใช้
        </button>
      </div>

      {/* Search / Filter / Sort — 7.2 */}
      <SearchFilterBar
        departments={departments}
        filters={{ search, gender, departmentId, sort }}
        onFilter={handleFilter}
      />

      {error && <div className="alert alert-error mb-4"><span>❌ {error}</span></div>}

      {loading && (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      )}

      {!loading && data?.users && (
        <>
          <UserTable
            users={data.users}
            deleting={deleting}
            onSelectUser={setSelectedId}
            onEditUser={(u) => setFormUser(u)}
            onDeleteUser={handleDelete}
          />
          <Pagination pagination={data.pagination} page={page} setPage={setPage} />
        </>
      )}

      {/* Detail Modal — 7.1 */}
      {selectedId && (
        <UserDetail userId={selectedId} onClose={() => setSelectedId(null)} />
      )}

      {/* Add / Edit Modal — 7.3 */}
      {formUser !== undefined && (
        <UserFormModal
          editUser={formUser}
          departments={departments}
          onClose={() => setFormUser(undefined)}
          onSaved={refetch}
        />
      )}
    </div>
  );
}
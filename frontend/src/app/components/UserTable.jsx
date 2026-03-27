// UserTable — แสดงรายการผู้ใช้พร้อม Department & Address
export default function UserTable({ users, deleting, onSelectUser, onEditUser, onDeleteUser }) {
  const genderLabel = { male: "ชาย", female: "หญิง", unspecified: "ไม่ระบุ" };

  const genderClass = {
    male:        "badge badge-info badge-sm",
    female:      "badge badge-pink badge-sm",
    unspecified: "badge badge-ghost badge-sm",
  };

  return (
    <div className="overflow-x-auto rounded-2xl shadow-md border border-base-200">
      <table className="table table-zebra w-full text-sm">
        <thead className="bg-base-200 text-base-content text-xs uppercase tracking-wider">
          <tr>
            <th>#</th>
            <th>ชื่อ – นามสกุล</th>
            <th>อายุ</th>
            <th>เพศ</th>
            <th>อีเมล</th>
            <th>โทรศัพท์</th>
            <th>แผนก</th>
            <th>จังหวัด</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr
              key={u.id}
              className="hover cursor-pointer transition-colors"
              onClick={() => onSelectUser(u.id)}
            >
              <td className="text-base-content/40 font-mono text-xs">{i + 1}</td>

              <td className="font-medium">{u.first_name} {u.last_name}</td>

              <td>{u.age}</td>

              <td>
                <span className={genderClass[u.gender] || "badge badge-ghost badge-sm"}>
                  {genderLabel[u.gender] || u.gender}
                </span>
              </td>

              <td className="text-primary">{u.email}</td>

              <td>{u.phone || "—"}</td>

              <td>
                {u.department ? (
                  <span className="badge badge-accent badge-sm">{u.department}</span>
                ) : (
                  <span className="badge badge-ghost badge-sm text-base-content/40">ไม่มีแผนก</span>
                )}
              </td>

              {/* ✅ td จังหวัด — ปิดตรงนี้ ไม่มีอะไรซ้อน */}
              <td className="text-base-content/70">
                {u.province || (
                  <span className="text-base-content/30 italic">ไม่มีที่อยู่</span>
                )}
              </td>

              {/* ✅ td จัดการ — เป็น sibling ไม่ใช่ลูกของ td จังหวัด */}
              <td onClick={(e) => e.stopPropagation()}>
                <div className="flex gap-1">
                  <button
                    className="btn btn-xs btn-ghost"
                    onClick={() => onEditUser(u)}
                  >✏️</button>
                  <button
                    className="btn btn-xs btn-ghost text-error"
                    disabled={deleting === u.id}
                    onClick={() => onDeleteUser(u.id)}
                  >
                    {deleting === u.id
                      ? <span className="loading loading-spinner loading-xs" />
                      : "🗑️"}
                  </button>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
import { useUser } from "../../hooks/useUser";

// UserDetail — เรียก GET /users/:id แสดงข้อมูลครบทุก field
export default function UserDetail({ userId, onClose }) {
  const { user, loading, error } = useUser(userId);

  return (
    <dialog open className="modal modal-bottom sm:modal-middle">
      <div className="modal-box max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">รายละเอียดผู้ใช้</h3>
          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* States */}
        {loading && (
          <div className="flex justify-center py-8">
            <span className="loading loading-spinner loading-md text-primary" />
          </div>
        )}
        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        {/* Content */}
        {user && !loading && (
          <div className="space-y-4">
            {/* ข้อมูลหลัก */}
            <Section title="ข้อมูลส่วนตัว">
              <Field label="ชื่อ"        value={`${user.first_name} ${user.last_name}`} />
              <Field label="อายุ"        value={`${user.age} ปี`} />
              <Field label="เพศ"         value={user.gender} />
              <Field label="อีเมล"       value={user.email} />
              <Field label="โทรศัพท์"    value={user.phone || "—"} />
            </Section>

            {/* แผนก */}
            <Section title="แผนก">
              {user.department ? (
                <span className="badge badge-accent">{user.department}</span>
              ) : (
                <span className="badge badge-ghost text-base-content/40">ไม่มีแผนก</span>
              )}
            </Section>

            {/* ที่อยู่ */}
            <Section title="ที่อยู่">
              {user.address ? (
                <>
                  <Field label="บ้านเลขที่" value={user.address.house_no} />
                  <Field label="ถนน"         value={user.address.street || "—"} />
                  <Field label="แขวง/ตำบล"  value={user.address.district} />
                  <Field label="จังหวัด"     value={user.address.province} />
                  <Field label="รหัสไปรษณีย์" value={user.address.postal_code} />
                </>
              ) : (
                <p className="text-base-content/40 italic">ไม่มีที่อยู่</p>
              )}
            </Section>
          </div>
        )}
      </div>
      {/* Backdrop */}
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-xs font-semibold text-base-content/50 uppercase tracking-wider mb-2">
        {title}
      </p>
      <div className="bg-base-200 rounded-xl p-3 space-y-1">{children}</div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-base-content/60">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

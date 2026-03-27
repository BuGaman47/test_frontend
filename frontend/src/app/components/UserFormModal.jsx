import { useState, useEffect } from "react";
import { createUser, updateUser } from "../../services/api";

const EMPTY = {
  first_name: "", last_name: "", age: "", gender: "unspecified",
  email: "", phone: "", department_id: "",
  // address (optional)
  house_no: "", street: "", district: "", province: "", postal_code: "",
};

export default function UserFormModal({ editUser = null, departments, onClose, onSaved }) {
  const isEdit = !!editUser;
  const [form, setForm]           = useState(EMPTY);
  const [showAddress, setShowAddress] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);

  // ถ้า edit → เติมข้อมูลเดิม
  useEffect(() => {
    if (editUser) {
      setForm({
        first_name:    editUser.first_name    || "",
        last_name:     editUser.last_name     || "",
        age:           editUser.age           || "",
        gender:        editUser.gender        || "unspecified",
        email:         editUser.email         || "",
        phone:         editUser.phone         || "",
        department_id: editUser.department_id || "",
        house_no:      editUser.address?.house_no    || "",
        street:        editUser.address?.street      || "",
        district:      editUser.address?.district    || "",
        province:      editUser.address?.province    || "",
        postal_code:   editUser.address?.postal_code || "",
      });
      setShowAddress(!!editUser.address);
    }
  }, [editUser]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        first_name:    form.first_name,
        last_name:     form.last_name,
        age:           Number(form.age),
        gender:        form.gender,
        email:         form.email,
        phone:         form.phone || null,
        department_id: form.department_id || null,
        // ส่ง address เฉพาะตอน toggle เปิด
        address: showAddress ? {
          house_no:    form.house_no,
          street:      form.street || null,
          district:    form.district,
          province:    form.province,
          postal_code: form.postal_code,
        } : null,
      };

      if (isEdit) await updateUser(editUser.id, payload);
      else        await createUser(payload);

      onSaved(); // refetch list
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog open className="modal modal-bottom sm:modal-middle">
      <div className="modal-box max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">{isEdit ? "แก้ไขผู้ใช้" : "เพิ่มผู้ใช้ใหม่"}</h3>
          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose}>✕</button>
        </div>

        {error && <div className="alert alert-error mb-3"><span>{error}</span></div>}

        <div className="space-y-3">
          {/* ชื่อ / นามสกุล */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="ชื่อ *">
              <input className="input input-bordered input-sm w-full" value={form.first_name}
                onChange={(e) => set("first_name", e.target.value)} />
            </Field>
            <Field label="นามสกุล *">
              <input className="input input-bordered input-sm w-full" value={form.last_name}
                onChange={(e) => set("last_name", e.target.value)} />
            </Field>
          </div>

          {/* อายุ / เพศ */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="อายุ *">
              <input type="number" className="input input-bordered input-sm w-full"
                value={form.age} onChange={(e) => set("age", e.target.value)} />
            </Field>
            <Field label="เพศ *">
              <select className="select select-bordered select-sm w-full"
                value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
                <option value="unspecified">ไม่ระบุ</option>
              </select>
            </Field>
          </div>

          {/* อีเมล / โทรศัพท์ */}
          <Field label="อีเมล *">
            <input type="email" className="input input-bordered input-sm w-full"
              value={form.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <Field label="โทรศัพท์">
            <input className="input input-bordered input-sm w-full"
              value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>

          {/* แผนก */}
          <Field label="แผนก">
            <select className="select select-bordered select-sm w-full"
              value={form.department_id} onChange={(e) => set("department_id", e.target.value)}>
              <option value="">ไม่มีแผนก</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </Field>

          {/* Address Toggle */}
          <div className="divider my-1">
            <button className="btn btn-xs btn-ghost"
              onClick={() => setShowAddress((v) => !v)}>
              {showAddress ? "▲ ซ่อนที่อยู่" : "▼ เพิ่มที่อยู่ (optional)"}
            </button>
          </div>

          {showAddress && (
            <div className="space-y-3 bg-base-200 rounded-xl p-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="บ้านเลขที่ *">
                  <input className="input input-bordered input-sm w-full"
                    value={form.house_no} onChange={(e) => set("house_no", e.target.value)} />
                </Field>
                <Field label="ถนน">
                  <input className="input input-bordered input-sm w-full"
                    value={form.street} onChange={(e) => set("street", e.target.value)} />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="แขวง/ตำบล *">
                  <input className="input input-bordered input-sm w-full"
                    value={form.district} onChange={(e) => set("district", e.target.value)} />
                </Field>
                <Field label="จังหวัด *">
                  <input className="input input-bordered input-sm w-full"
                    value={form.province} onChange={(e) => set("province", e.target.value)} />
                </Field>
              </div>
              <Field label="รหัสไปรษณีย์ *">
                <input className="input input-bordered input-sm w-full"
                  value={form.postal_code} onChange={(e) => set("postal_code", e.target.value)} />
              </Field>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="modal-action">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>ยกเลิก</button>
          <button className="btn btn-primary btn-sm" disabled={loading} onClick={handleSubmit}>
            {loading ? <span className="loading loading-spinner loading-xs" /> : null}
            {isEdit ? "บันทึก" : "เพิ่มผู้ใช้"}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop"><button onClick={onClose} /></form>
    </dialog>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label py-0 pb-1">
        <span className="label-text text-xs text-base-content/60">{label}</span>
      </label>
      {children}
    </div>
  );
}
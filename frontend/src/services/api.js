// ============================================================
//  API Service — เชื่อมต่อ Backend REST API
// ============================================================

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || "Request failed");
  }
  return res.json();
}

// ── 7.1 ──────────────────────────────────────────────────────
// GET /users?page=1&limit=10&search=&gender=&department_id=&sort=
export const getUsers = (params = {}) => {
  // ลบ key ที่ value ว่าง/null ออก ไม่ส่ง query param ที่ไม่จำเป็น
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined)
  );
  const qs = new URLSearchParams(clean).toString();
  return request(`/users${qs ? `?${qs}` : ""}`);
};

// GET /users/:id
export const getUserById = (id) => request(`/users/${id}`);

// ── 7.2 ──────────────────────────────────────────────────────
// GET /departments  (สำหรับ dropdown filter & form)
export const getDepartments = () => request("/departments");

// ── 7.3 ──────────────────────────────────────────────────────
// POST /users
export const createUser = (body) =>
  request("/users", { method: "POST", body: JSON.stringify(body) });

// PUT /users/:id
export const updateUser = (id, body) =>
  request(`/users/${id}`, { method: "PUT", body: JSON.stringify(body) });

// DELETE /users/:id
export const deleteUser = (id) =>
  request(`/users/${id}`, { method: "DELETE" });
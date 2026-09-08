const rawApi = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = rawApi && typeof rawApi === "string" ? rawApi.trim().replace(/\/+$/g, "") : "http://localhost:5000/api";

export const api = async (path, options = {}) => {
  const token = localStorage.getItem("token");
  const p = path.startsWith("/") ? path : `/${path}`;
  let res;
  try {
    res = await fetch(`${API_URL}${p}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error(`Cannot connect to the backend at ${API_URL}. Start the backend and try again.`);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

// src/utils/api.ts
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/auth";

async function request(path: string, body: any) {
  console.log("[API] request:", `${API_BASE}${path}`, body);
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    console.error("[API] non-json response:", text);
    throw new Error("Non-JSON response from server");
  }
  console.log("[API] response:", res.status, json);
  if (!res.ok) throw new Error(json?.msg || `HTTP ${res.status}`);
  return json;
}

export function registerUser(email: string, name: string) {
  return request("/register", { email, name });
}

export function loginUser(email: string) {
  return request("/login", { email });
}

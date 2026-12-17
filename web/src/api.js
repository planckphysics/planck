export async function getMe() {
  const res = await fetch("/api/me");
  return res.ok ? res.json() : null;
}

export async function authenticate(action, body) {
  const res = await fetch(`/api/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export const logout = () => fetch("/api/logout", { method: "POST" });
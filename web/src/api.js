export async function getMe() {
  const res = await fetch("/api/me");
  return res.ok ? res.json() : null;
}

export async function authenticate(action, body) {
  let res;
  try {
    res = await fetch(`/api/${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw Object.assign(new Error("network"), { code: "network" });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(data.error ?? "server"), { code: data.code ?? "server" });
  }
  return data;
}

export const logout = () => fetch("/api/logout", { method: "POST" });
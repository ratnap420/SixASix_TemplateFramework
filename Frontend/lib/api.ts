const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function handleJson<T>(res: Response, method: string, path: string): Promise<T> {
  if (!res.ok) {
    throw new Error(`${method} ${path} failed: ${res.status}`);
  }

  try {
    return (await res.json()) as T;
  } catch {
    // kalau nggak ada body
    return undefined as T;
  }
}

export async function apiGet<T = unknown>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    method: "GET",
  });

  return handleJson<T>(res, "GET", path);
}

export async function apiPost<T = unknown>(
  path: string,
  body?: any,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    ...init,
  });

  return handleJson<T>(res, "POST", path);
}

export async function apiPut<T = unknown>(
  path: string,
  body?: any,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    ...init,
  });

  return handleJson<T>(res, "PUT", path);
}

export async function apiDelete<T = unknown>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "DELETE",
    ...init,
  });

  return handleJson<T>(res, "DELETE", path);
}

// export async function apiFetch<T>(
//   url: string,
//   options: RequestInit & { params?: Record<string, any>; body?: any } = {},
//   signal?: AbortSignal
// ): Promise<T | null> {
//   try {
//     let finalUrl = url;

//     if ((options.method || "GET").toUpperCase() === "GET") {
//       if (options.params && Object.keys(options.params).length > 0) {
//         const qs = new URLSearchParams();
//         Object.entries(options.params).forEach(([key, value]) => {
//           if (value !== undefined && value !== null) qs.append(key, String(value));
//         });
//         finalUrl = `${url}?${qs.toString()}`;
//       }
//     }

//     const headers: Record<string, string> = {};

//     if ((options.method || "GET").toUpperCase() !== "GET") {
//       headers["Content-Type"] = "application/json";
//     }

//     const fetchOptions: RequestInit = {
//       ...options,
//       method: options.method || "GET",
//       headers: { ...(options.headers || {}), ...headers },
//       signal,
//     };

//     if (fetchOptions.method && fetchOptions.method.toUpperCase() !== "GET" && options.body) {
//       fetchOptions.body = JSON.stringify(options.body);
//     }

//     const res = await fetch(finalUrl, fetchOptions);

//     if (!res.ok) {
//       console.error(`API Error ${res.status}:`, await res.text());
//       return null;
//     }

//     if (res.status === 204) return null; // No Content
//     return (await res.json()) as T;
//   } catch (err: any) {
//     if (err.name === "AbortError") {
//       console.warn("Request aborted:", url);
//       return null;
//     }
//     console.error("Network error:", err);
//     return null;
//   }
// }

export async function apiFetch<T>(
  url: string,
  options: RequestInit & { params?: Record<string, any>; body?: any } = {}
): Promise<T> {
  try {
    const method = options.method?.toUpperCase() || 'GET';

    let finalUrl = url;

    // Добавляем параметры для GET
    if (method === 'GET' && options.params) {
      const params = new URLSearchParams();
      Object.entries(options.params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      });
      finalUrl += `?${params.toString()}`;
    }

    const fetchOptions: RequestInit = {
      ...options,
      method,
    };

    if (method !== 'GET' && options.body !== undefined) {
      fetchOptions.headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      };
      fetchOptions.body = JSON.stringify(options.body);
    }

    const response = await fetch(finalUrl, fetchOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json() as T;
  } catch (error) {
    console.error('apiFetch error:', error);
    throw error;
  }
}


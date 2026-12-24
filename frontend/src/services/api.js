export async function api(path, method = "GET", body) {
  const file = body instanceof FormData;
  const r = await fetch("/api/" + path, {
    method,
    headers: {
      ...(!path.startsWith("public/") && sessionStorage.token
        ? { Authorization: "Bearer " + sessionStorage.token }
        : {}),
      ...(file ? {} : { "Content-Type": "application/json" }),
    },
    body: file ? body : JSON.stringify(body),
  });
  const v = await r.json();
  if (!r.ok)
    throw Error(
      Array.isArray(v.detail)
        ? v.detail.map((x) => x.loc.slice(1).join(" ") + " " + x.msg).join(", ")
        : v.detail,
    );
  return v;
}

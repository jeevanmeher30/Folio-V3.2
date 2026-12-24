import React from "react";
export function Inbox({ api }) {
  const [items, set] = React.useState([]),
    [err, E] = React.useState("");
  async function refresh(id) {
    try {
      if (id) await api("requests/" + id, "PUT");
      set(await api("requests"));
      E("");
    } catch (x) {
      E(x.message);
    }
  }
  React.useEffect(() => {
    refresh();
  }, []);
  return (
    <section>
      <h3>Enquiries ({items.length})</h3>
      <button className="light" onClick={() => refresh()}>
        Refresh inbox
      </button>
      {err && <p>{err}</p>}
      {items.map((x) => (
        <article className="request" key={x.id}>
          <small>
            {x.status} · {new Date(x.created).toLocaleString()}
          </small>
          <h3>{x.subject}</h3>
          {x.name} · {x.contact}
          <p>{x.message}</p>
          <button onClick={() => refresh(x.id)}>
            {x.status === "New" ? "Mark handled" : "Reopen"}
          </button>
        </article>
      ))}
    </section>
  );
}

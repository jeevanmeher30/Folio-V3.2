import React from "react";
import { api } from "../services/api";
export default function Dashboard({
  sites,
  busy,
  openSite,
  run,
  setSites,
  plans,
}) {
  return (
    <main className="manager">
      <div className="row">
        <h2>My websites</h2>
        <button disabled={busy} onClick={() => openSite()}>
          + Create website
        </button>
      </div>
      {!sites.length && <p>Create your first website to get started.</p>}
      <div className="grid md:grid-cols-2 gap-6">
        {sites.map((x) => (
          <article className="paper" key={x.id}>
            <small>
              {x.industry}　 /　{" "}
              {x.slug ? plans[x.tier] + " · Published" : "Draft"}
            </small>
            <h3>{x.company}</h3>
            {x.slug && (
              <a
                className="underline"
                href={"/site/" + x.slug}
                target="_blank"
                rel="noreferrer"
              >
                /site/{x.slug} ↗
              </a>
            )}
            <div className="row">
              <button
                disabled={busy}
                onClick={() =>
                  run(async () => openSite(await api("websites/" + x.id)))
                }
              >
                {x.slug ? "Manage site" : "Resume draft"} →
              </button>
              {!x.slug && (
                <button
                  disabled={busy}
                  className="light"
                  onClick={() => {
                    if (
                      confirm(
                        "Permanently delete the draft for " + x.company + "?",
                      )
                    )
                      run(async () => {
                        await api("websites/" + x.id, "DELETE");
                        setSites(await api("websites"));
                      });
                  }}
                >
                  Delete draft
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

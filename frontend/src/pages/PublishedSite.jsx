import React from "react";
import { api } from "../services/api";
import { Inbox } from "../components/Inbox";
export default function PublishedSite({
  plans,
  site,
  profile,
  run,
  setError,
  setStep,
  setPage,
  openSite,
}) {
  const url = location.origin + "/site/" + site?.slug;

  return (
    <div className="panel">
      <small>PUBLISHED / {plans[site.tier]}</small>
      <h2>{profile.company}</h2>
      <a className="underline break-all" target="_blank" href={url}>
        {url} ↗
      </a>
      <div className="row">
        <button
          onClick={() =>
            run(async () => {
              await navigator.clipboard.writeText(url);
              setError("Copied!");
            })
          }
        >
          Copy link
        </button>
        <button
          className="light"
          onClick={() => {
            setStep(0);
            setPage("edit");
          }}
        >
          Edit details
        </button>
      </div>
      <button className="light" onClick={() => openSite()}>
        + Create website
      </button>
      <Inbox
        key={site.id}
        api={(path, ...args) =>
          api("websites/" + site.id + "/" + path, ...args)
        }
      />
    </div>
  );
}

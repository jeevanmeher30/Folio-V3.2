import React from "react";
import { api } from "../services/api";
import { X } from "lucide-react";
import { Entries } from "../components/Entries";
import { MapFrame } from "../templates/Common";
import { samples, code, label } from "../templates/data";
import { blank } from "../services/profile";
export default function WebsiteEditor({
  profile,
  setProfile,
  step,
  setStep,
  setPage,
  busy,
  run,
  setSite,
  site,
  themes,
}) {
  const steps = ["Business", "Brand & media", "Work & reviews", "Contact"];
  function update(k, v) {
    setProfile((old) => ({ ...old, [k]: v }));
  }
  function field(k, label, type = "text", required = false) {
    const Tag = type === "area" ? "textarea" : "input";
    return (
      <label>
        {label}
        {required ? " *" : ""}
        <Tag
          type={type}
          min="0"
          required={required}
          value={profile[k] ?? ""}
          onChange={(e) => update(k, e.target.value)}
        />
      </label>
    );
  }
  function upload(k, label) {
    const multi = k === "gallery";
    return (
      <section>
        <label>
          {label}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple={multi}
            onChange={(e) => {
              const files = [...e.target.files];
              run(async () => {
                let urls = [];
                for (const file of files) {
                  const form = new FormData();
                  form.append("file", file);
                  urls.push(await api("upload", "POST", form));
                }
                if (urls.length)
                  update(k, multi ? [...profile[k], ...urls] : urls[0]);
              });
            }}
          />
        </label>
        <div className="row">
          {(multi ? profile[k] : [profile[k]]).map(
            (url, i) =>
              url && (
                <button
                  type="button"
                  key={i}
                  title="Remove image"
                  onClick={() =>
                    update(k, multi ? profile[k].filter((x) => x !== url) : "")
                  }
                >
                  <img width="60" src={url} />
                  <X />
                </button>
              ),
          )}
        </div>
      </section>
    );
  }

  return (
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        if (busy) return;
        if (step < 3) return setStep(step + 1);
        run(async () => {
          const result = await api(
            site ? "websites/" + site.id : "websites",
            site ? "PUT" : "POST",
            {
              ...profile,
              social: profile.social.map((v) => v.trim()).filter(Boolean),
            },
          );
          setProfile(result.data);
          setSite(result);
          setPage(result.slug ? "live" : "plans");
        });
      }}
    >
      <small>YOUR WEBSITE　 /　 0{step + 1} OF 04</small>
      <h2>{steps[step]}</h2>
      {profile.demo && (
        <p>
          Sample content and photos enabled. Replace details before sharing.{" "}
          <button
            type="button"
            className="light"
            onClick={() => update("demo", false)}
          >
            Remove sample image defaults
          </button>
        </p>
      )}
      {step === 0 && (
        <>
          {!site?.data && (
            <button
              className="light"
              type="button"
              onClick={() =>
                setProfile(samples.find((x) => x.industry === profile.industry))
              }
            >
              Use {profile.industry} example
            </button>
          )}
          {field("company", "Company name", "text", true)}
          <label>
            Industry
            <select
              value={profile.industry}
              onChange={(e) => {
                if (
                  !profile.services?.length &&
                  !profile.projects?.length &&
                  !profile.demo
                )
                  update("industry", e.target.value);
                else if (
                  confirm(
                    "Switching industry resets example and industry-specific content. Continue?",
                  )
                )
                  setProfile(
                    profile.demo
                      ? { ...blank, industry: e.target.value }
                      : {
                          ...profile,
                          industry: e.target.value,
                          services: [],
                          projects: [],
                          doctors: [],
                          faq: [],
                        },
                  );
              }}
            >
              {Object.keys(themes).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          {field("tagline", "Tagline", "text", true)}
          {field("about", "About your business", "area", true)}
        </>
      )}
      {step === 1 && (
        <>
          {upload("logo", "Logo")}
          {upload("banner", "Hero image (optional)")}
          {field("founder", label[code(profile)][2])}
          {field("bio", "Founder bio", "area")}
          {upload("photo", "Founder photo")}
          {upload("gallery", "Gallery")}
        </>
      )}
      {step === 2 && (
        <>
          <Entries {...{ d: profile, field, update, run, api }} />
        </>
      )}
      {step === 3 && (
        <>
          {field("phone", "Phone (digits with optional +)", "tel", true)}
          {field("email", "Contact email", "email", true)}
          {field("hours", "Opening hours")}
          {field("address", "Business address", "text", true)}
          {field("location", "Map location (optional address override)")}
          <MapFrame d={profile} />
          <label>
            Social URLs, comma separated
            <input
              value={profile.social.join(",")}
              onChange={(e) =>
                update(
                  "social",
                  e.target.value ? e.target.value.split(",") : [],
                )
              }
            />
          </label>
        </>
      )}
      <div className="row">
        {step > 0 && (
          <button
            type="button"
            className="light"
            onClick={() => setStep(step - 1)}
          >
            Back
          </button>
        )}
        <button disabled={busy}>
          {busy
            ? "Working…"
            : step < 3
              ? "Continue →"
              : site?.slug
                ? "Save live changes"
                : "Save & choose design"}
        </button>
      </div>
    </form>
  );
}

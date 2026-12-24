import { api } from "../services/api";
import React, { useState as use } from "react";
import { MapPin, Phone, Mail, ArrowRight, X, ChevronDown } from "lucide-react";
import { Art } from "./Art";
export const parts = (x) =>
  x
    ?.split(",")
    .map((v) => v.trim())
    .filter(Boolean) || [];
export const find = (text, q) =>
  text.toLowerCase().includes(q.trim().toLowerCase());
export function MapFrame({ d }) {
  return d.address || d.location ? (
    <div className="mapbox">
      <a
        target="_blank"
        rel="noreferrer"
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(d.location || d.address)
        }
      >
        <MapPin /> {d.location || d.address} ↗
      </a>
      <iframe
        title="Business location"
        width="100%"
        height="215"
        loading="lazy"
        onLoad={(e) => e.currentTarget.classList.add("loaded")}
        src={
          "https://maps.google.com/maps?output=embed&q=" +
          encodeURIComponent(d.location || d.address)
        }
      />
    </div>
  ) : null;
}
export function FAQ({ d }) {
  return (
    d.faq?.length > 0 && (
      <section id="faq">
        <h2>
          {d.industry === "Restaurant"
            ? "Plan your visit"
            : "Frequently asked questions"}
        </h2>
        {d.faq.map((x) => (
          <details key={x.title}>
            <summary>
              {x.title}
              <ChevronDown />
            </summary>
            <p>{x.description}</p>
          </details>
        ))}
      </section>
    )
  );
}
export function Founder({ d, id, c, t }) {
  if (!t) return null;
  return (
    <section id="about" className="founder band">
      {(d.photo || d.demo) && (
        <Art id={id} k="face" url={d.photo} alt={d.founder} />
      )}
      <div>
        <h3>{d.founder || "About us"}</h3>
        {d.founder && c !== "r" && (
          <small>{c === "h" ? "Founder & Physician" : "Founder"}</small>
        )}
        {((c === "r" && t >= 2) || (c === "h" && t === 3)) && d.bio && (
          <p>{d.about}</p>
        )}
        <p>{d.bio || d.about}</p>
      </div>
      <div className="stats">
        {[
          [
            d.completed,
            {
              h: "community clinics",
              r: "events",
              i: "projects delivered",
              e: "homes sold",
            }[c],
          ],
          [d.clients, { h: "patients served", r: "guests" }[c] || "clients"],
        ].map(([n, l]) => (
          <div key={l}>
            <strong>{Number(n).toLocaleString("en-IN")}</strong>
            {l}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Gallery({ d, c, id, pop, children }) {
  const photos = d.gallery?.length ? d.gallery : d.demo ? ["", "", ""] : [];
  const [i, S] = use(0);
  return (
    <>
      {photos.length > 0 && (
        <section id="gallery">
          <h2>
            {
              {
                h: "Our facilities",
                r: id === "r3" ? "The venue" : "Inside " + d.company,
                i: "Inside the studio",
                e: "Interior gallery",
              }[c]
            }
          </h2>
          <div className="tiles">
            {photos.map((url, n) => (
              <button
                className="gallery"
                key={n}
                onClick={() =>
                  pop(
                    <Art
                      id={id}
                      k="gallery"
                      url={url}
                      n={n}
                      alt="Gallery photograph"
                    />,
                  )
                }
              >
                <Art
                  id={id}
                  k="gallery"
                  url={url}
                  n={n}
                  alt={"Gallery " + (n + 1)}
                />
                {d.demo && c === "h" && !url && (
                  <strong>
                    {
                      (id === "h3"
                        ? ["Diagnostics", "Pharmacy", "Patient rooms"]
                        : ["Outpatient clinic", "Imaging", "Laboratory"])[n]
                    }
                  </strong>
                )}
              </button>
            ))}
          </div>
        </section>
      )}
      {children}

      {d.reviews?.length > 0 && (
        <blockquote className="review-slider">
          {d.reviews.length > 1 && (
            <button
              className="review-arrow"
              aria-label="Previous review"
              onClick={() => S((i - 1 + d.reviews.length) % d.reviews.length)}
            >
              ←
            </button>
          )}

          <div className="review-content">
            <div>“{d.reviews[i]?.description}”</div>
            <small>— {d.reviews[i]?.title}</small>
          </div>

          {d.reviews.length > 1 && (
            <button
              className="review-arrow"
              aria-label="Next review"
              onClick={() => S((i + 1) % d.reviews.length)}
            >
              →
            </button>
          )}
        </blockquote>
      )}
    </>
  );
}
export function Contact({ d, t, c }) {
  const to =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(d.location || d.address);
  return (
    <>
      <section id="contact" className={"contact " + (!t ? "band" : "")}>
        {t > 0 && <MapFrame d={d} />}
        <div>
          <h2>
            {
              {
                h: "Plan your visit",
                r: "Visit us",
                e: "Our office",
                i: t ? "Get in touch" : "Have a project in mind?",
              }[c]
            }
          </h2>
          <div className="reach">
            <a href={to} target="_blank" rel="noreferrer">
              <MapPin />
              {d.address}
            </a>
            {d.hours && <span>{d.hours}</span>}
            <a href={"mailto:" + d.email}>
              <Mail />
              {d.email}
            </a>
            <a href={"tel:" + d.phone}>
              <Phone />
              {c === "h"
                ? "Call reception"
                : c === "r" && t >= 2
                  ? "Call for takeaway"
                  : "Call us"}
            </a>
            <a className="cta" href={to} target="_blank" rel="noreferrer">
              Get directions <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <footer>
        <strong>{d.company}</strong>
        {d.social?.map((url) => (
          <a key={url} href={url}>
            {new URL(url).hostname}
          </a>
        ))}
        <button
          onClick={(event) =>
            event.currentTarget.closest(".web").scrollIntoView()
          }
        >
          Back to top ↑
        </button>
      </footer>
    </>
  );
}
export function Popup({ content, close }) {
  const ref = React.useRef();
  React.useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onKeyDown={(e) => e.stopPropagation()}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {content}
      </div>
    </dialog>
  );
}
export function Enquiry({ subject, initial = "", slug }) {
  const [status, S] = use(""),
    [busy, B] = use(false);
  async function send(e) {
    e.preventDefault();
    if (!slug) return S("Preview only. Publish to receive enquiries.");
    B(true);
    try {
      await api("public/site/" + slug + "/requests", "POST", {
        subject,
        ...Object.fromEntries(new FormData(e.target)),
      });
      S("Request received. Please wait for confirmation.");
    } catch {
      S("Could not send. Please try again.");
    } finally {
      B(false);
    }
  }
  return (
    <form onSubmit={send}>
      <h2>{subject}</h2>
      {!status.startsWith("Request received") && (
        <>
          <label>
            Name
            <input name="name" required maxLength={100} />
          </label>
          <label>
            Phone or email
            <input name="contact" required minLength={5} maxLength={160} />
          </label>
          <label>
            Enquiry
            <textarea
              name="message"
              maxLength={1500}
              defaultValue={initial}
              placeholder="Please avoid sharing sensitive details"
            />
          </label>
          <button className="cta" disabled={busy}>
            Send request
          </button>
        </>
      )}
      <p role="status">{status}</p>
    </form>
  );
}

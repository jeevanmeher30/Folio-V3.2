import React, { useState } from "react";
import {
  Stethoscope,
  HeartPulse,
  Baby,
  Bone,
  Brain,
  Ear,
  CalendarDays,
  MapPin,
  ShieldCheck,
  FlaskConical,
  ChevronRight,
} from "lucide-react";
import { Art } from "./Art";
import { FAQ, Founder, find, Gallery } from "./Common";
export default function Hospital(p) {
  const { d, id, t, title, ask, pop, go, mini } = p;
  const [q, Q] = useState(""),
    [filter, F] = useState("");
  const docs = d.doctors || [];
  function profile(x, n) {
    pop(
      <>
        {(d.demo || x.image) && <Art id={id} k="docs" n={n} url={x.image} />}
        <h2>{x.title}</h2>
        <p>{x.description}</p>
        <p>
          {x.category} {x.schedule}
        </p>
        <button
          className="cta"
          onClick={() => ask("Appointment enquiry", x.title)}
        >
          Appointment enquiry
        </button>
      </>,
    );
  }
  function department(x) {
    pop(
      <>
        <h2>{x.title}</h2>
        <p>{x.description}</p>
        {t > 1 &&
          docs.map(
            (v, n) =>
              find(v.category || v.description, x.title) && (
                <button key={n} onClick={() => profile(v, n)}>
                  {v.title} →
                </button>
              ),
          )}
        <button
          className="cta"
          onClick={() => ask("Appointment enquiry", x.title)}
        >
          Ask about {x.title}
        </button>
      </>,
    );
  }
  function help(title, key) {
    const a = d.faq?.find((x) => find(x.title, key));
    if (a)
      pop(
        <>
          <h2>{title}</h2>
          <p>{a.description}</p>
          <a href={"tel:" + d.phone}>Call reception</a>
        </>,
      );
    else go("contact");
  }
  const tip = (Icon, text, fn, sub) => (
    <button onClick={fn}>
      <Icon />
      <span>
        {text}
        {sub && <small>{sub}</small>}
      </span>
    </button>
  );
  return (
    <>
      <header>
        <div>
          <h1>{title}</h1>
          {t === 3 && docs.length ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                F(q);
                go("doctors");
              }}
            >
              <p>Search by doctor name or speciality</p>
              <div className="flexline">
                <input
                  aria-label="Doctor name or speciality"
                  placeholder="Doctor name or speciality"
                  value={q}
                  onChange={(e) => Q(e.target.value)}
                />
                <button className="cta">Search</button>
              </div>
            </form>
          ) : (
            <p>{d.about}</p>
          )}
          <button
            className={t === 3 ? "" : "cta"}
            onClick={() =>
              t
                ? ask("Appointment enquiry")
                : (location.href = "tel:" + d.phone)
            }
          >
            {t ? "Appointment enquiry →" : "Call for an appointment →"}
          </button>
        </div>
        <Art id={id} url={d.banner} />
      </header>
      {t > 0 && (
        <div className="shortcuts">
          {t === 2 &&
            docs.length > 0 &&
            tip(Stethoscope, "Find a doctor", () => go("doctors"))}
          {tip(
            CalendarDays,
            t === 3 ? "OPD hours" : "OPD timings",
            () => go("contact"),
            t === 3 && d.hours,
          )}
          {t === 1 &&
            tip(Stethoscope, "Browse specialities", () => go("services"))}
          {t === 3 && (
            <>
              {tip(ShieldCheck, "Insurance", () =>
                help("Insurance", "insurance"),
              )}
              {tip(FlaskConical, "Reports desk", () =>
                help("Reports", "reports"),
              )}
            </>
          )}
          {tip(MapPin, "Get directions", () => go("contact"))}
        </div>
      )}
      {!mini && (
        <>
          <section id="services">
            <h2>
              {
                [
                  "Departments",
                  "Our specialities",
                  "Specialities",
                  "Browse departments",
                ][t]
              }
            </h2>
            <div className="departments">
              {d.services.map((x, n) => {
                const Icon = [Stethoscope, HeartPulse, Baby, Bone, Brain, Ear][
                  n % 6
                ];
                return (
                  <button key={n} onClick={() => department(x)}>
                    <Icon />
                    {x.title}
                    {(t === 0 || t === 3) && <ChevronRight />}
                  </button>
                );
              })}
            </div>
          </section>
          {t > 1 && docs.length > 0 && (
            <section id="doctors">
              <h2>Our doctors</h2>
              {filter && (
                <button
                  onClick={() => {
                    F("");
                    Q("");
                  }}
                >
                  Clear search for “{filter}” ×
                </button>
              )}
              <div className="doctors">
                {docs.map(
                  (x, n) =>
                    find(
                      x.title + " " + x.category + " " + x.description,
                      filter,
                    ) && (
                      <button key={n} onClick={() => profile(x, n)}>
                        {(x.image || d.demo) && (
                          <Art id={id} k="docs" n={n} url={x.image} />
                        )}
                        <span>
                          {x.title}
                          <small>{x.description}</small>
                        </span>
                        <small>
                          {t === 3 && x.schedule
                            ? "OPD: " + x.schedule
                            : "View profile →"}
                        </small>
                      </button>
                    ),
                )}
              </div>
              {!docs.some((x) =>
                find(x.title + " " + x.category + " " + x.description, filter),
              ) && (
                <p>
                  No matching profile.{" "}
                  <a href={"tel:" + d.phone}>Call reception</a>
                </p>
              )}
            </section>
          )}
          <Founder {...p} />
          {t === 3 && d.faq?.length > 0 && (
            <div className="split">
              <FAQ d={d} />
              <Art id={id} k="side" />
            </div>
          )}
          {t > 1 && (
            <>
              <Gallery {...p} />
              {d.projects?.length > 0 && (
                <section className="community">
                  <h2>Community care</h2>
                  {d.projects.map((x, i) => (
                    <details key={i}>
                      <summary>{x.title} +</summary>
                      <p>{x.description}</p>
                      {x.image && <img src={x.image} />}
                    </details>
                  ))}
                </section>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}

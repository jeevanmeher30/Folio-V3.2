import React, { useState as use } from "react";
import { Heart, MapPin, KeyRound, Calendar, FileText } from "lucide-react";
import { Art } from "./Art";
import { Founder, FAQ, Gallery } from "./Common";
function price(n) {
  return !n
    ? "On request"
    : n >= 1e7
      ? "₹" + +(n / 1e7).toFixed(3) + " Cr"
      : n >= 1e5
        ? "₹" + +(n / 1e5).toFixed(3) + " L"
        : "₹" + n;
}
export function Estate(p) {
  const { d, id, t, title, ask, go, mini, pop, saved, save, only } = p;
  const [a, A] = use(""),
    [b, B] = use(""),
    [limit, L] = use(""),
    [selected, S] = use(0),
    [tab, T] = use(d.demo || d.services[0]?.plan ? "Floor plan" : "Overview");
  const homes = d.services.map((x, n) => ({
    ...x,
    n,
    key: x.title + x.locality,
  }));
  const list = homes.filter(
    (x) =>
      (!a || a === x.locality) &&
      (!b || +b === +x.bhk) &&
      (!limit || (x.price > 0 && x.price <= +limit)) &&
      (!only || saved.includes(x.key)),
  );
  const home = list.find((x) => x.n === selected) || list[0];
  const select = (label, value, on, options) => (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => on(e.target.value)}
    >
      <option value="">{label}</option>
      {[...new Set(options)].filter(Boolean).map((v) => (
        <option key={v} value={v}>
          {label === "Budget"
            ? "Up to " + price(v)
            : label === "BHK"
              ? v + " BHK"
              : v}
        </option>
      ))}
    </select>
  );
  function tour(x) {
    if (t === 3) {
      S(x.n);
      go("tour");
    } else ask("Schedule a visit", x.title);
  }
  function art(x) {
    return (
      (d.demo || x.image) && (
        <Art id={id} k="items" n={x.n} url={x.image} alt={x.title} />
      )
    );
  }
  function view(x) {
    S(x.n);
    if (t === 2) {
      T("Overview");
      go("property");
      return;
    }
    pop(
      <>
        <h2>
          {x.title} · {price(x.price)}
        </h2>
        {art(x)}
        <p>
          {x.locality} {x.status}
        </p>
        <p>{x.description}</p>
        <p>{x.features}</p>
        {t > 1 && (x.plan || (d.demo && x.n === 0)) && (
          <Art id={id} k="plan" url={x.plan} />
        )}
        <button
          className="cta"
          onClick={() => {
            pop(null);
            tour(x);
          }}
        >
          Schedule a visit
        </button>
      </>,
    );
  }
  function card(x) {
    return (
      <article key={x.n}>
        <div className="housepic">
          {art(x)}
          {t > 1 && (
            <button
              className="heart"
              aria-label={"Save " + x.title}
              aria-pressed={saved.includes(x.key)}
              onClick={() => save(x.key)}
            >
              <Heart fill={saved.includes(x.key) ? "currentColor" : "none"} />
            </button>
          )}
        </div>
        <div>
          <h3>{x.title}</h3>
          <p>
            <MapPin />
            {x.locality}
          </p>
          {t !== 3 && (
            <span>
              {x.bhk > 0 && x.bhk + " BHK　"}
              {x.area > 0 && Number(x.area).toLocaleString() + " sq ft"}
            </span>
          )}
          {t === 2 && <p>{x.description}</p>}
        </div>
        <div>
          <strong>{price(x.price)}</strong>
          {t !== 3 && <button onClick={() => view(x)}>View details →</button>}
        </div>
      </article>
    );
  }
  return (
    <>
      <header>
        <div>
          <h1>{title}</h1>
          <p>{d.about}</p>
          {t < 2 && (
            <button className="cta" onClick={() => go("services")}>
              Explore homes →
            </button>
          )}
        </div>
        <Art id={id} url={d.banner} />
      </header>
      {t > 1 && (
        <div className="searchbox">
          {select(
            "Locality",
            a,
            A,
            homes.map((x) => x.locality),
          )}
          {select(
            "Budget",
            limit,
            L,
            [5000000, 8000000, 10000000, 15000000, 20000000, 50000000],
          )}
          {select(
            "BHK",
            b,
            B,
            homes.map((x) => x.bhk),
          )}
          <button className="cta" onClick={() => go("services")}>
            Search homes
          </button>
        </div>
      )}
      {!mini && (
        <>
          <section id="services">
            <h2>
              {only
                ? "Saved homes"
                : [
                    "Homes for sale",
                    "Available homes",
                    "Properties",
                    "Compare homes",
                  ][t]}
            </h2>
            {list.length === 0 ? (
              <p>No matching homes. Change your filters or saved selection.</p>
            ) : t === 3 ? (
              <div className="compare">
                <table>
                  <thead>
                    <tr>
                      <th>Property</th>
                      {list.map((x) => (
                        <td key={x.n}>{card(x)}</td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries({
                      locality: "Locality",
                      bhk: "Bedrooms",
                      area: "Area",
                      status: "Status",
                    }).map(([k, l]) => (
                      <tr key={k}>
                        <th>{l}</th>
                        {list.map((x) => (
                          <td key={x.n}>
                            {x[k]
                              ? k === "area"
                                ? Number(x[k]).toLocaleString() + " sq ft"
                                : x[k] + (k === "bhk" ? " BHK" : "")
                              : "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <th />
                      {list.map((x) => (
                        <td key={x.n}>
                          <button onClick={() => view(x)}>View home →</button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="listings">{list.map(card)}</div>
            )}
          </section>
          {t === 2 && home && (
            <section id="property" className="split band">
              <div>
                <h2>Inside {home.title}</h2>
                <p>{home.description}</p>
                <p>{home.features}</p>
                <button className="cta" onClick={() => tour(home)}>
                  Schedule a visit
                </button>
              </div>
              <div>
                <div className="tabs">
                  {["Overview", "Floor plan", "Amenities"].map((v) => (
                    <button
                      key={v}
                      aria-pressed={tab === v}
                      onClick={() => T(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                {tab === "Overview" ? (
                  art(home)
                ) : tab === "Amenities" ? (
                  <p>{home.features || "Contact us for details"}</p>
                ) : home.plan || (d.demo && home.n === 0) ? (
                  <Art id={id} k="plan" url={home.plan} />
                ) : (
                  <button onClick={() => ask("Request floor plan", home.title)}>
                    Request floor plan
                  </button>
                )}
              </div>
            </section>
          )}
          {t === 3 && home && (
            <form
              id="tour"
              className="band searchbox"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.target);
                ask(
                  "Site visit request",
                  [home.title, data.get("day"), data.get("slot")].join(" · "),
                );
              }}
            >
              <h3>Plan a site visit</h3>
              <select
                aria-label="Property"
                value={home.n}
                onChange={(e) => S(+e.target.value)}
              >
                {list.map((x) => (
                  <option value={x.n} key={x.n}>
                    {x.title}
                  </option>
                ))}
              </select>
              <input
                type="date"
                aria-label="Preferred day"
                required
                name="day"
                min={new Date().toLocaleDateString("sv-SE")}
              />
              <select aria-label="Time" name="slot">
                <option>Morning</option>
                <option>Afternoon</option>
              </select>
              <button className="cta">Request a visit</button>
            </form>
          )}
          <section className="shortcuts band">
            <h3>Our services</h3>
            <span>
              <KeyRound />
              Home search
            </span>
            <span>
              <Calendar />
              Site visits
            </span>
            <span>
              <FileText />
              Purchase support
            </span>
          </section>
          {t > 1 && d.projects?.length > 0 && (
            <section id="work">
              <h2>Recent handovers</h2>
              <div className="tiles">
                {d.projects.map((x, n) => (
                  <article key={n}>
                    {x.image && <img src={x.image} />}
                    <h3>{x.title}</h3>
                    <p>{x.description}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          <Founder {...p} />
          {t > 1 && <Gallery {...p} />}
          {t === 3 && <FAQ d={d} />}
        </>
      )}
    </>
  );
}

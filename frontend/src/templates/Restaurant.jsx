import React, { useState } from "react";
import { Utensils, ShoppingBag, Sun, Car, Clock, MapPin } from "lucide-react";
import { Art } from "./Art";
import { FAQ, Founder, parts, find, Gallery } from "./Common";
export default function Restaurant(p) {
  const { d, t, title, id, ask, go, mini, pop } = p;
  const [q, Q] = useState(""),
    [veg, V] = useState(false),
    [cat, C] = useState("All");
  const categories = [
    "All",
    ...new Set(d.services.map((x) => x.category).filter(Boolean)),
  ];
  const list = d.services
    .map((x, n) => ({ ...x, n }))
    .filter(
      (x) =>
        (cat === "All" || cat === x.category) &&
        (!veg || x.diet === "Veg") &&
        find(x.title + " " + x.description, q),
    );
  return (
    <>
      <header>
        <div>
          <h1>{title}</h1>
          {t < 2 ? (
            <p>{d.about}</p>
          ) : (
            <>
              <p>
                <MapPin />
                {d.address}
              </p>
              <p>
                <Clock />
                {d.hours}
              </p>
            </>
          )}
          <div className="flexline">
            <button className="cta" onClick={() => go("services")}>
              View menu →
            </button>
            {t === 2 && <a href={"tel:" + d.phone}>Call to reserve</a>}
            {t === 3 && (
              <button onClick={() => go("contact")}>Get directions</button>
            )}
          </div>
        </div>
        <Art id={id} url={d.banner} />
      </header>
      {t === 3 && (
        <div className="shortcuts">
          {parts(d.amenities).map((v, i) => {
            const Icon = [Utensils, ShoppingBag, Sun, Car][i % 4];
            return (
              <span key={v}>
                <Icon />
                {v}
              </span>
            );
          })}
        </div>
      )}
      {!mini && (
        <>
          <section id="services">
            <div className="flexline">
              <h2>
                {
                  [
                    "Lunch favourites",
                    "From the kitchen",
                    "Our menu",
                    "Explore the menu",
                  ][t]
                }
              </h2>
              {t === 3 && (
                <input
                  aria-label="Search dishes"
                  placeholder="Search dishes"
                  value={q}
                  onChange={(e) => Q(e.target.value)}
                />
              )}
            </div>
            {t >= 2 && (
              <div className="tabs">
                {categories.map((v) => (
                  <button key={v} aria-pressed={cat === v} onClick={() => C(v)}>
                    {v}
                  </button>
                ))}
                <label>
                  <input
                    type="checkbox"
                    checked={veg}
                    onChange={() => V(!veg)}
                  />{" "}
                  Veg only
                </label>
              </div>
            )}
            <div className="menu">
              {list.map((x) => (
                <article key={x.n}>
                  {(x.image || d.demo) && (
                    <Art
                      id={id}
                      k="items"
                      n={x.n}
                      url={x.image}
                      alt={x.title}
                    />
                  )}
                  <div>
                    <small className={x.diet === "Veg" ? "veg" : "meat"}>
                      {x.diet}
                    </small>
                    <h3>{x.title}</h3>
                    <p>{x.description}</p>
                    {t > 1 && <small>{x.spice}</small>}
                  </div>
                  {x.price > 0 && <strong>₹{x.price}</strong>}
                </article>
              ))}
            </div>
            {!list.length && <p>No dishes match those filters.</p>}
          </section>
          <Founder {...p} />
          {t > 1 && (
            <>
              <Gallery {...p}>
                {d.projects?.length > 0 && (
                  <section id="groups">
                    <h2>Events & Catering</h2>

                    <div className="events-grid">
                      {d.projects.map((x, i) => (
                        <article key={i} className="group band">
                          {(x.image || d.demo) && (
                            <Art id={id} k="side" url={x.image} />
                          )}

                          <div>
                            <h3>{x.title}</h3>
                            <p>{x.description}</p>

                            <button
                              className="cta"
                              onClick={() => ask("Group dining", x.title)}
                            >
                              Ask about catering →
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </Gallery>

              {t === 3 && <FAQ d={d} />}
            </>
          )}
        </>
      )}
    </>
  );
}

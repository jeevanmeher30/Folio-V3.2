import React, { useState } from "react";
import { Laptop, Cloud, Link, Search, Layers, Rocket } from "lucide-react";
import { Art } from "./Art";
import { FAQ, Founder, parts, Gallery } from "./Common";
export default function Technology(p) {
  const { d, id, t, title, ask, pop, go, mini } = p;
  const [choice, C] = useState(0),
    [index, S] = useState(0);
  const stack = (
    <div className="stack">
      {parts(d.stack).map((v) => (
        <span key={v}>{v}</span>
      ))}
    </div>
  );
  function project(x, i) {
    return (x.image || d.demo) && <Art id={id} k="items" n={i} url={x.image} />;
  }
  return (
    <>
      <header>
        <div>
          <h1>{title}</h1>
          <p>{d.about}</p>
          {t === 3 ? (
            <>
              {stack}
              {d.banner && <Art id={id} url={d.banner} />}
            </>
          ) : (
            <button
              className="cta"
              onClick={() =>
                t === 2 && d.projects?.length
                  ? go("work")
                  : ask("Discuss a project")
              }
            >
              {t === 2 && d.projects?.length
                ? "See our work ↓"
                : "Talk to us ↗"}
            </button>
          )}
        </div>
        {t === 3 ? (
          <article className="selector">
            <h3>Project enquiry</h3>
            {d.services.map((x, n) => (
              <label key={n}>
                <input
                  type="radio"
                  name={"choice" + id}
                  checked={choice === n}
                  onChange={() => C(n)}
                />
                {x.title}
              </label>
            ))}
            <button
              className="cta"
              onClick={() =>
                ask("Discuss my project", d.services[choice]?.title)
              }
            >
              Discuss my project →
            </button>
          </article>
        ) : (
          <Art id={!d.demo && t === 2 ? "i0" : id} url={d.banner} />
        )}
      </header>
      {!mini && (
        <>
          <section id="services">
            <div>
              <h2>
                {
                  [
                    "What we build",
                    "Our expertise",
                    "Engineering services",
                    "Services",
                  ][t]
                }
              </h2>
              {t === 1 && stack}
            </div>
            <div className="tiles">
              {d.services.map((x, n) => {
                const Icon = [Laptop, Link, Cloud][n % 3];
                return t === 1 ? (
                  <details key={n} open={n === 0}>
                    <summary>
                      <Icon />
                      {x.title} <span>+</span>
                    </summary>
                    <p>{x.description}</p>
                  </details>
                ) : (
                  <article key={n}>
                    <Icon />
                    <h3>{x.title}</h3>
                    <p>{x.description}</p>
                    {t === 2 && (
                      <div className="stack">
                        {parts(x.tech).map((v) => (
                          <small key={v}>{v}</small>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
          {!t && stack}
          {t >= 2 && d.projects?.length > 0 && (
            <section id="work">
              <h2>{t === 3 ? "Client results" : "Selected work"}</h2>
              {t === 3 && (
                <div className="tabs">
                  {d.projects.map((x, i) => (
                    <button
                      key={i}
                      aria-pressed={index === i}
                      onClick={() => S(i)}
                    >
                      {x.category || x.title}
                    </button>
                  ))}
                </div>
              )}
              <div className="cases">
                {d.projects.map(
                  (x, i) =>
                    (t === 2 || index === i) && (
                      <article key={i}>
                        {project(x, i)}
                        <div>
                          <h3>{x.title}</h3>
                          <strong>{x.result}</strong>
                          <p>{x.description}</p>
                          <button
                            onClick={() =>
                              pop(
                                <>
                                  <h2>{x.title}</h2>
                                  {project(x, i)}
                                  <p>{x.description}</p>
                                  <strong>{x.result}</strong>
                                  <button
                                    className="cta"
                                    onClick={() =>
                                      ask("Discuss a similar project", x.title)
                                    }
                                  >
                                    Discuss a similar project
                                  </button>
                                </>,
                              )
                            }
                          >
                            View case study →
                          </button>
                        </div>
                      </article>
                    ),
                )}
              </div>
            </section>
          )}
          {t === 3 && (
            <section id="process" className="band shortcuts">
              <h3>How we work</h3>
              <span>
                <Search /> Discover
              </span>
              <span>
                <Layers /> Prototype
              </span>
              <span>
                <Rocket /> Deliver
              </span>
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

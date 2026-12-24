import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Site from "../templates/Site";
import { samples } from "../templates/data";
export default function Home({ sample, plans, prices, themes, start, open }) {
  const [index, set] = useState(0);
  const d = samples[index];
  return (
    <main>
      <div className="landing">
        <div>
          <small>✳　 WEBSITE STUDIO</small>
          <h1>
            Your business,
            <br />
            <em>online.</em>
          </h1>
          <p>
            Choose a design, add your details and publish a site you can update
            anytime.
          </p>
          <div className="row">
            <button onClick={start}>
              Build my site <ArrowRight size={18} />
            </button>
            <a href="#designs">See designs ↓</a>
          </div>
        </div>
        <div className="show">
          <div className="window">
            <div className="chrome">
              ● ● ●{" "}
              <span>/site/{d.company.toLowerCase().replaceAll(" ", "-")}</span>
              <button aria-label="Explore sample" onClick={() => open(d, 3)}>
                <ArrowUpRight size={18} />
              </button>
            </div>
            <Site themes={themes} d={d} t={3} mini />
          </div>
          <div className="switch">
            <button
              aria-label="Previous industry"
              onClick={() => set((index + 3) % 4)}
            >
              <ChevronLeft />
            </button>
            <button onClick={() => open(d, 3)}>
              Explore {d.industry} sample ↗
            </button>
            <button
              aria-label="Next industry"
              onClick={() => set((index + 1) % 4)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <section id="designs">
        <small>01 / TEMPLATE COLLECTION</small>
        <h2>Four ways to show up.</h2>
        <div className="filters">
          {samples.map((item, i) => (
            <button key={i} aria-pressed={index === i} onClick={() => set(i)}>
              {item.industry}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((name, i) => (
            <div key={name} className="paper">
              <Site mini themes={themes} d={d} t={i} />
              <div className="caption">
                <h3>
                  {name} · ₹{prices[i].toLocaleString("en-IN")}
                </h3>
                <button onClick={() => open(d, i)}>Preview ↗</button>
              </div>
              <p>
                {
                  [
                    "A simple introduction with services and contact details.",
                    "Adds a founder profile, business stats and a map.",
                    "Adds projects, gallery and customer reviews.",
                    "All sections with interactive tools and motion.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </section>
      <section id="how">
        <small>02 / HOW IT WORKS</small>
        <h2>From profile to published.</h2>
        <div className="cards">
          {[
            "Add your business details and photos.",
            "Preview the four designs with your content.",
            "Complete test checkout and share your link.",
          ].map((x, i) => (
            <p key={x}>
              0{i + 1}　{x}
            </p>
          ))}
        </div>
        <button onClick={start}>
          Get started <ArrowRight />
        </button>
      </section>
    </main>
  );
}

import React, { useState as use } from "react";
import { Cross, Sunrise, House, Layers, Menu, Heart } from "lucide-react";
import Restaurant from "./Restaurant";
import Hospital from "./Hospital";
import Technology from "./Technology";
import { Estate } from "./Estate";
import { Popup, Enquiry, Contact } from "./Common";
export { MapFrame } from "./Common";
import { code, defaultTitles, samples } from "./data";
import "./fonts.css";
import "./web.css";
const palettes = {
  h: [
    "#00786e|#eaf7fc|Public Sans|Public Sans",
    "#007369|#e4f5ef|Lora|DM Sans",
    "#00775e|#e9faf4|Source Sans 3|Source Sans 3",
    "#007c74|#e1f6fd|Inter|Roboto",
  ],
  r: [
    "#db432f|#fff0e6|Poppins|Inter",
    "#ac391b|#fff9f4|Lora|Source Sans 3",
    "#226416|#eef6e9|Manrope|DM Sans",
    "#be400e|#fff1e5|Plus Jakarta Sans|Noto Sans",
  ],
  i: [
    "#134ce0|#e6efff|Plus Jakarta Sans|Inter",
    "#006149|#e5f9ef|Newsreader|Lato",
    "#4934d7|#efedff|Space Grotesk|IBM Plex Sans",
    "#00796d|#e0f8f7|Manrope|Source Sans 3",
  ],
  e: [
    "#1249ce|#e4f6ff|DM Sans|Open Sans",
    "#345f33|#edf5e9|Lora|Source Sans 3",
    "#4133c1|#efeeff|Space Grotesk|Inter",
    "#00645b|#e7f5f3|Manrope|Noto Sans",
  ],
};
export default function Site({ d, t, mini = false }) {
  const c = code(d),
    id = c + t,
    [accent, wash, head, body] = palettes[c][t].split("|"),
    Page = { h: Hospital, r: Restaurant, i: Technology, e: Estate }[c],
    Icon = { h: Cross, r: Sunrise, e: House, i: Layers }[c];
  const slug = location.pathname.startsWith("/site/")
    ? location.pathname.split("/")[2]
    : "";
  const storage = "saved-" + (slug || d.company);
  const [content, pop] = use(null),
    [menu, M] = use(false),
    [only, O] = use(false),
    [saved, U] = use(() => {
      try {
        return JSON.parse(localStorage.getItem(storage) || "[]");
      } catch {
        return [];
      }
    });
  const ref = React.useRef();
  function save(key) {
    const next = saved.includes(key)
      ? saved.filter((v) => v !== key)
      : [...saved, key];
    U(next);
    try {
      localStorage.setItem(storage, JSON.stringify(next));
    } catch {}
  }
  function go(key) {
    M(false);
    requestAnimationFrame(() => {
      const el = ref.current?.querySelector("#" + key);
      (el || ref.current)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }
  function ask(subject, initial) {
    M(false);
    pop(<Enquiry key={subject + initial} {...{ slug, subject, initial }} />);
  }
  const title =
    d.demo &&
    samples.find((x) => x.industry === d.industry)?.tagline === d.tagline
      ? defaultTitles[c][t]
      : d.tagline;
  const p = { id, c, d, t, mini, pop, go, ask, title, only, saved, save };
  const links = [
    [
      "services",
      {
        r: "Menu",
        h: "Departments",
        e: t === 3 ? "Compare" : "Homes",
        i: "Services",
      }[c],
    ],
    t > 1 && c === "h" && d.doctors?.length && ["doctors", "Doctors"],
    t > 1 &&
      c === "h" &&
      (d.demo || d.gallery?.length) && ["gallery", "Facilities"],
    t > 1 &&
      c !== "h" &&
      d.projects?.length && [
        { r: "groups", h: "gallery" }[c] || "work",
        { r: "Groups", h: "Facilities", e: "Our work", i: "Case studies" }[c],
      ],
    t > 0 && ["about", c === "r" ? "Our kitchen" : "About"],
    t === 3 && d.faq?.length && ["faq", "FAQ"],
    ["contact", c === "i" ? "Contact" : "Visit us"],
  ].filter(Boolean);
  return (
    <div
      ref={ref}
      className={"web " + id + " " + c + " tier" + t + (mini ? " thumb" : "")}
      inert={mini}
      style={{ "--a": accent, "--wash": wash, "--head": head, "--body": body }}
    >
      <nav>
        <button className="brand" onClick={() => ref.current.scrollIntoView()}>
          {d.logo ? <img src={d.logo} alt="" /> : <Icon />}
          {d.company}
        </button>
        <div className={"webnav " + (menu ? "open" : "")}>
          {links.map(([k, l]) => (
            <button
              key={k}
              onClick={() => {
                if (k === "services") O(false);
                go(k);
              }}
            >
              {l}
            </button>
          ))}
        </div>
        {c === "e" && t >= 2 && (
          <button
            aria-pressed={only}
            onClick={() => {
              O(!only);
              go("services");
            }}
          >
            <Heart /> {only ? "Show all" : "Saved"} ({saved.length})
          </button>
        )}
        {c === "r" || c === "h" ? (
          <a className="cta" href={"tel:" + d.phone}>
            {c === "h" ? "Call reception" : t ? "Call to reserve" : "Call us"}
          </a>
        ) : (
          <button
            className="cta"
            onClick={() =>
              c === "e" && t === 3 && ref.current?.querySelector("#tour")
                ? go("tour")
                : ask(c === "e" ? "Request a visit" : "Discuss a project")
            }
          >
            {c === "e" ? "Request a visit" : "Start a project"}
          </button>
        )}
        <button
          aria-label="Navigation"
          className="hamburger"
          onClick={() => M(!menu)}
        >
          <Menu />
        </button>
      </nav>
      <Page {...p} />
      {!mini && <Contact {...p} />}
      {content && <Popup content={content} close={() => pop(null)} />}
    </div>
  );
}

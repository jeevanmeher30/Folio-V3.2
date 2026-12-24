import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import Site from "./templates/Site";
import "./styles/builder.css";
import Home from "./pages/Home";
import { hospital as sample } from "./templates/data";
import { api } from "./services/api";
import { blank } from "./services/profile";
import Navigation from "./components/Navigation";
import Dashboard from "./pages/Dashboard";
import Account from "./pages/Account";
import WebsiteEditor from "./pages/WebsiteEditor";
import DesignPicker from "./pages/DesignPicker";
import Checkout from "./pages/Checkout";
import PublishedSite from "./pages/PublishedSite";
const path = location.pathname,
  publicSite = path.startsWith("/site/");
const { themes, plans, prices } = await api("config");
const root = createRoot(document.getElementById("root"));
let initial = null;
if (publicSite) {
  try {
    const { data, tier } = await api("public" + path.replace(/\/$/, ""));
    document.title = data.company + " | " + data.tagline;
    root.render(<Site d={data} t={tier} themes={themes} />);
  } catch {
    root.render(<center>Not published</center>);
  }
} else {
  if (sessionStorage.token)
    try {
      initial = await api("websites");
    } catch {
      sessionStorage.removeItem("token");
    }
  root.render(<App />);
}
function App() {
  const [demo, setDemo] = useState(sample);
  const [page, setPage] = useState(initial ? "dashboard" : "home"),
    [profile, setProfile] = useState(blank),
    [sites, setSites] = useState(initial),
    [site, setSite] = useState(null),
    [step, setStep] = useState(0),
    [preview, setPreview] = useState(null),
    [tier, setTier] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, step]);
  React.useEffect(() => {
    if (preview === null) return;
    const close = (e) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]"))
        setPreview(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [preview]);
  async function run(fn) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  function dashboard() {
    if (
      page === "edit" &&
      JSON.stringify(profile) !== JSON.stringify(site?.data || blank) &&
      !confirm("Leave without saving your changes?")
    )
      return;
    run(async () => {
      setSites(await api("websites"));
      setPage("dashboard");
    });
  }
  function openSite(site = null) {
    setError("");
    setStep(0);
    setTier(0);
    setSite(site);
    setProfile(site?.data || blank);
    setPage(site?.slug ? "live" : "edit");
  }
  function home() {
    if (
      page === "edit" &&
      JSON.stringify(profile) !== JSON.stringify(site?.data || blank) &&
      !confirm("Leave without saving your changes?")
    )
      return;
    setError("");
    setPage("home");
    window.scrollTo(0, 0);
  }
  return (
    <>
      <Navigation {...{ page, setPage, sites, busy, dashboard, home }} />
      {error && (
        <button className="error" onClick={() => setError("")}>
          {error} ×
        </button>
      )}
      {page === "dashboard" && (
        <Dashboard {...{ sites, busy, openSite, run, setSites, plans }} />
      )}
      {["register", "login"].includes(page) && (
        <Account {...{ page, run, busy, setSites, setPage, openSite }} />
      )}
      {page === "edit" && (
        <WebsiteEditor
          {...{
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
          }}
        />
      )}
      {page === "plans" && (
        <DesignPicker
          {...{
            setStep,
            setPage,
            profile,
            plans,
            prices,
            themes,
            setTier,
            setPreview,
          }}
        />
      )}
      {page === "pay" && (
        <Checkout
          {...{
            profile,
            plans,
            prices,
            tier,
            busy,
            run,
            setSite,
            site,
            setPage,
          }}
        />
      )}
      {page === "live" && (
        <PublishedSite
          {...{
            plans,
            site,
            profile,
            run,
            setError,
            setStep,
            setPage,
            openSite,
          }}
        />
      )}
      {page === "home" && (
        <Home
          {...{ sample, plans, prices, themes }}
          start={() => {
            if (sites) openSite();
            else setPage("register");
            window.scrollTo(0, 0);
          }}
          open={(item, i) => {
            setDemo(item);
            setPreview(i);
          }}
        />
      )}
      {preview !== null && (
        <div className="overlay" role="dialog">
          <button onClick={() => setPreview(null)}>Close preview ×</button>
          <Site
            key={preview}
            d={page === "home" ? demo : profile}
            t={preview}
            themes={themes}
          />
        </div>
      )}
    </>
  );
}

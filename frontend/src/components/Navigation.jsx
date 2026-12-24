import React from "react";
import { Layers } from "lucide-react";
export default function Navigation({
  page,
  setPage,
  sites,
  busy,
  dashboard,
  home,
}) {
  return (
    <nav className="bar">
      <b style={{ cursor: "pointer" }} onClick={() => home()}>
        <Layers /> Folio
      </b>
      {page === "home" && (
        <div className="links">
          <a href="#designs">Templates & pricing</a>
          <a href="#how">How it works</a>
        </div>
      )}
      {sites ? (
        <div className="row">
          <button className="light" onClick={home}>
            Home
          </button>
          <button disabled={busy} className="light" onClick={dashboard}>
            My websites
          </button>
          <button
            onClick={() => {
              sessionStorage.removeItem("token");
              location.reload();
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <button
          onClick={() => setPage(page === "login" ? "register" : "login")}
        >
          {page === "login" ? "Sign up" : "Log in"} ↗
        </button>
      )}
    </nav>
  );
}

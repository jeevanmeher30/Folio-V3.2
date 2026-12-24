import React from "react";
import { api } from "../services/api";
export default function Account({
  page,
  run,
  busy,
  setSites,
  setPage,
  openSite,
}) {
  return (
    <form
      className="panel narrow"
      onSubmit={(e) => {
        e.preventDefault();
        const body = Object.fromEntries(new FormData(e.target));
        run(async () => {
          sessionStorage.token = (
            await api("auth/" + page, "POST", body)
          ).token;
          const result = await api("websites");
          setSites(result);
          if (result.length) setPage("dashboard");
          else openSite();
        });
      }}
    >
      <h2>{page === "login" ? "Welcome back" : "Create your account"}</h2>
      {page === "register" && (
        <label>
          Name
          <input name="name" required />
        </label>
      )}
      <label>
        Email
        <input name="email" required type="email" />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          required
          minLength="8"
          placeholder="8+ characters"
        />
      </label>
      <button disabled={busy}>Continue →</button>
    </form>
  );
}

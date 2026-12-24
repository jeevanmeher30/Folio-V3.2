import React from "react";
import { api } from "../services/api";
export default function Checkout({
  profile,
  plans,
  prices,
  tier,
  busy,
  run,
  setSite,
  site,
  setPage,
}) {
  return (
    <div className="panel narrow">
      <small>TEST CHECKOUT</small>
      <h2>{profile.company}</h2>
      <p>
        {profile.industry} / {plans[tier]}
      </p>
      <p>No real money will be charged.</p>
      <button
        disabled={busy}
        onClick={() =>
          run(async () => {
            setSite(
              await api("websites/" + site.id + "/checkout", "POST", {
                tier,
              }),
            );
            setPage("live");
          })
        }
      >
        Pay ₹{prices[tier]} & publish
      </button>
      <button className="light" onClick={() => setPage("plans")}>
        Back
      </button>
    </div>
  );
}

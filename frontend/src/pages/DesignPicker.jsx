import React from "react";
import Site from "../templates/Site";
export default function DesignPicker({
  setStep,
  setPage,
  profile,
  plans,
  prices,
  themes,
  setTier,
  setPreview,
}) {
  return (
    <main>
      <button
        className="light"
        onClick={() => {
          setStep(0);
          setPage("edit");
        }}
      >
        ← Edit details
      </button>
      <h2>Choose your {profile.industry.toLowerCase()} design</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {plans.map((name, i) => (
          <div className="paper" key={i}>
            <Site mini d={profile} t={i} themes={themes} />
            <h3>
              {name} · ₹{prices[i].toLocaleString("en-IN")}
            </h3>
            <p>
              {[
                "About, logo, services & contact",
                "Founder, stats & map",
                "Projects, gallery & reviews",
                "Enhanced hero, interactive tools & motion",
              ]
                .slice(0, i + 1)
                .join(" • ")}
            </p>
            <div className="row">
              <button className="light" onClick={() => setPreview(i)}>
                Preview
              </button>
              <button
                onClick={() => {
                  setTier(i);
                  setPage("pay");
                }}
              >
                Choose →
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

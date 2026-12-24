import React from "react";
import { code, label } from "../templates/data";
export function Entries({ d, field, update, run, api }) {
  const c = code(d),
    labels = label[c];
  function list(k, title, extra = []) {
    const items = d[k] || [];
    return (
      <section className="editlist">
        <h3>{title}</h3>
        {items.map((x, i) => {
          const change = (key, v) =>
            update(
              k,
              items.map((item, j) => (i === j ? { ...item, [key]: v } : item)),
            );
          return (
            <fieldset key={i}>
              <legend>
                {title} · {i + 1}
              </legend>
              {["title", "description", ...extra].map((key) => {
                const options = {
                  diet: ["Veg", "Non-veg"],
                  spice: ["Not spicy", "Mild", "Medium spicy", "Spicy"],
                  status: ["Ready", "Under construction", "Sold"],
                }[key];
                const name =
                  {
                    image: "Photo",
                    price: "Price in rupees",
                    area: "Area in sq ft",
                    bhk: "BHK",
                    features: "Amenities",
                    plan: "Floor plan image",
                    tech: "Technologies",
                    schedule: "OPD days",
                    category: k === "doctors" ? "Department" : "Category",
                  }[key] || key;
                if (["image", "plan"].includes(key))
                  return (
                    <div key={key}>
                      <label>
                        {name}
                        <input
                          type="file"
                          accept="image/png,image/webp,image/jpeg"
                          onChange={(e) => {
                            const f = e.target.files[0];
                            if (f)
                              run(async () => {
                                const form = new FormData();
                                form.append("file", f);
                                change(key, await api("upload", "POST", form));
                              });
                          }}
                        />
                      </label>
                      {x[key] && (
                        <button type="button" onClick={() => change(key, "")}>
                          <img src={x[key]} width="60" />
                          Remove
                        </button>
                      )}
                    </div>
                  );
                const numeric = ["price", "area", "bhk"].includes(key);
                return (
                  <label key={key}>
                    {name}
                    {options ? (
                      <select
                        value={x[key] || ""}
                        onChange={(e) => change(key, e.target.value)}
                      >
                        <option value="">Select</option>
                        {options.map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={numeric ? "number" : "text"}
                        min="0"
                        required={
                          ["title", "description"].includes(key) || numeric
                        }
                        value={x[key] ?? ""}
                        onChange={(e) =>
                          change(
                            key,
                            numeric && e.target.value !== ""
                              ? +e.target.value
                              : e.target.value,
                          )
                        }
                      />
                    )}
                  </label>
                );
              })}
              <button
                type="button"
                className="light"
                onClick={() =>
                  update(
                    k,
                    items.filter((_, j) => i !== j),
                  )
                }
              >
                Remove entry
              </button>
            </fieldset>
          );
        })}
        <button
          type="button"
          className="light"
          onClick={() => update(k, [...items, { title: "", description: "" }])}
        >
          + Add entry
        </button>
      </section>
    );
  }
  return (
    <>
      {c === "i" && field("stack", "Technology stack, comma separated")}
      {c === "r" && field("amenities", "Amenities, comma separated")}
      {list(
        "services",
        labels[0],
        {
          h: [],
          r: ["image", "price", "diet", "category", "spice"],
          i: ["tech"],
          e: [
            "image",
            "locality",
            "bhk",
            "area",
            "price",
            "status",
            "features",
            "plan",
          ],
        }[c],
      )}
      {c === "h" &&
        list("doctors", "Doctors", ["image", "category", "schedule"])}
      {list(
        "projects",
        labels[1],
        c === "i" ? ["image", "category", "result"] : ["image"],
      )}
      {list("reviews", "Reviews")}
      {list("faq", "Premium FAQs")}
      {field("completed", labels[3], "number", true)}
      {field("clients", labels[4], "number", true)}
    </>
  );
}

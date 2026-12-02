"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { store } from "@/data/catalog";
import { wholesale } from "@/data/wholesale";

const products = ["Whey Concentrate", "Whey Isolate", "Hydrolyzed Whey", "Creapure® Creatine"];
const field =
  "h-14 w-full border border-line bg-transparent px-4 text-[0.95rem] text-warm placeholder:text-mute focus:border-lime focus:outline-none";

/** Bulk enquiry — composes a message and hands it to WhatsApp or email (no backend needed). */
export default function WholesaleEnquiry() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", city: "", qty: String(wholesale.minOrderKg), notes: "" });
  const [picked, setPicked] = useState([products[0]]);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggle = (p) => setPicked((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]));

  function message() {
    return [
      "Wholesale enquiry — HV Nutrition",
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      form.city && `City: ${form.city}`,
      `Products: ${picked.join(", ")}`,
      `Quantity: ${form.qty} kg`,
      form.notes && `Notes: ${form.notes}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function validate() {
    if (!form.name.trim() || !form.phone.trim()) return "Please add your name and phone number.";
    if (picked.length === 0) return "Pick at least one product.";
    if (!(Number(form.qty) >= wholesale.minOrderKg)) return `Minimum order is ${wholesale.minOrderKg} kg.`;
    return "";
  }

  function send(via) {
    const err = validate();
    setError(err);
    if (err) return;
    const text = encodeURIComponent(message());
    const url =
      via === "whatsapp"
        ? `https://wa.me/${store.phoneHref.replace(/\D/g, "")}?text=${text}`
        : `mailto:${store.email}?subject=${encodeURIComponent("Wholesale enquiry")}&body=${text}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self", "noopener");
  }

  return (
    <form onSubmit={(e) => (e.preventDefault(), send("whatsapp"))} className="flex flex-col gap-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *"><input className={field} value={form.name} onChange={set("name")} autoComplete="name" required /></Field>
        <Field label="Company"><input className={field} value={form.company} onChange={set("company")} autoComplete="organization" /></Field>
        <Field label="Phone *"><input className={field} value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel" required /></Field>
        <Field label="City"><input className={field} value={form.city} onChange={set("city")} autoComplete="address-level2" /></Field>
      </div>

      <fieldset>
        <legend className="eyebrow mb-3 text-mute">Products</legend>
        <div className="flex flex-wrap gap-2">
          {products.map((p) => {
            const on = picked.includes(p);
            return (
              <button
                key={p}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(p)}
                className={`border px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                  on ? "border-lime bg-lime text-ink" : "border-line text-warm hover:border-lime hover:text-lime"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Field label={`Quantity (kg) — min ${wholesale.minOrderKg}`}>
        <input className={field} value={form.qty} onChange={set("qty")} type="number" min={wholesale.minOrderKg} step="5" inputMode="numeric" />
      </Field>
      <Field label="Notes">
        <textarea className={`${field} h-28 py-3`} value={form.notes} onChange={set("notes")} placeholder="Delivery location, packing, timelines…" />
      </Field>

      {error && <p role="alert" className="text-sm text-lime">{error}</p>}

      <div className="flex flex-col gap-3 xs:flex-row">
        <Button type="submit" arrow>Enquire on WhatsApp</Button>
        <Button type="button" variant="ghost" onClick={() => send("email")}>Send by email</Button>
      </div>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="eyebrow text-mute">{label}</span>
      {children}
    </label>
  );
}

"use client";

/** "Reserve my size" for a coming-soon shoe: name, phone, colour, size. No payment; the shop calls when it lands. */
import { CheckCircle2 } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

import { normalisePhone, sizeName } from "@/lib/format";
import { PublicApiError, publicFetch } from "@/lib/public-client";
import type { Colourway } from "@/lib/types";

type Done = { reference: string; size: string; colour: string; message: string };

export function PreorderForm({
  slug,
  name,
  colourways,
  initialColour,
}: {
  slug: string;
  name: string;
  colourways: Colourway[];
  initialColour?: string;
}) {
  const [cw, setCw] = useState(colourways.find((c) => c.slug === initialColour)?.slug ?? colourways[0]?.slug ?? "");
  const colour = colourways.find((c) => c.slug === cw);
  const [size, setSize] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const id = `po-${slug}`;

  useEffect(() => {
    setSize("");
  }, [cw]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ps-checkout-contact-v1") ?? "{}");
      if (saved.full_name) setFullName(saved.full_name);
      if (saved.phone) setPhone(saved.phone);
    } catch {
      /* nothing saved */
    }
  }, []);

  if (!colourways.length || !colourways.some((c) => c.sizes.length)) {
    return <p className="sf-small sf-muted">Sizes will be announced soon. Call the shop to reserve.</p>;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.full_name = "Enter your name.";
    if (!normalisePhone(phone)) errs.phone = "Enter a 10-digit mobile number starting with 98 or 97.";
    if (!size) errs.size = "Choose your size.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const r = await publicFetch<Done>("/api/public/preorders/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          article: slug,
          variant_id: Number(size),
          full_name: fullName,
          phone,
          note,
          website: hp,
        }),
      });
      setDone(r);
    } catch (err) {
      setErrors({ form: err instanceof PublicApiError ? err.message : "Couldn't send. Try again." });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="sf-notice sf-notice--ok" role="status">
        <CheckCircle2 size={22} aria-hidden />
        <div>
          <b>
            Size reserved: {done.colour}, {done.size}
          </b>
          <p>
            {done.message} Your reference is <b>{done.reference}</b>. No payment until it arrives.
          </p>
        </div>
      </div>
    );
  }

  const a11y = (f: string) => ({
    id: `${id}-${f}`,
    "aria-invalid": !!errors[f] || undefined,
    "aria-describedby": errors[f] ? `${id}-${f}-err` : undefined,
  });
  const err = (f: string) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="sf-err">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form className="sf-fields" onSubmit={submit} noValidate aria-label={`Reserve ${name}`}>
      <div className="sf-form-row sf-form-row--2">
        {colourways.length > 1 && (
          <div className="sf-field">
            <label htmlFor={`${id}-colour`}>Colour</label>
            <select id={`${id}-colour`} className="ps-input" value={cw} onChange={(e) => setCw(e.target.value)}>
              {colourways.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="sf-field">
          <label htmlFor={`${id}-size`}>Size</label>
          <select className="ps-input" value={size} onChange={(e) => setSize(e.target.value)} {...a11y("size")}>
            <option value="">Choose a size</option>
            {colour?.sizes.map((s) => (
              <option key={s.variant_id} value={s.variant_id}>
                {sizeName(s.size_system, s.size_label)}
              </option>
            ))}
          </select>
          {err("size")}
        </div>
      </div>
      <div className="sf-form-row sf-form-row--2">
        <div className="sf-field">
          <label htmlFor={`${id}-full_name`}>Your name</label>
          <input
            className="ps-input"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            {...a11y("full_name")}
          />
          {err("full_name")}
        </div>
        <div className="sf-field">
          <label htmlFor={`${id}-phone`}>Mobile number</label>
          <input
            className="ps-input"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="98XXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            {...a11y("phone")}
          />
          {err("phone")}
        </div>
      </div>
      <div className="sf-field">
        <label htmlFor={`${id}-note`}>
          Note <span className="sf-optional">(optional)</span>
        </label>
        <input
          className="ps-input"
          value={note}
          maxLength={300}
          onChange={(e) => setNote(e.target.value)}
          id={`${id}-note`}
        />
      </div>
      <div aria-hidden style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website{" "}
          <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="website" />
        </label>
      </div>
      {errors.form && (
        <p className="sf-err" role="alert">
          {errors.form}
        </p>
      )}
      <div>
        <button className="ps-btn ps-btn--accent ps-btn--lg" disabled={busy}>
          {busy ? "Sending…" : "Reserve my size"}
        </button>
        <p className="sf-small sf-muted" style={{ marginTop: 8 }}>
          Free to reserve. We call you when it arrives; pay only then.
        </p>
      </div>
    </form>
  );
}

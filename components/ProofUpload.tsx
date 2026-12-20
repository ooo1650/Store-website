"use client";

import { CheckCircle2, ImageUp } from "lucide-react";
import { useId, useState } from "react";

import { PublicApiError, publicFetch } from "@/lib/public-client";
import type { PublicOrder } from "@/lib/types";

export const PROOF_MAX_BYTES = 5 * 1024 * 1024;
export const PROOF_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function proofProblem(file: File): string | null {
  if (!PROOF_TYPES.includes(file.type)) return "Use a JPG, PNG or WebP screenshot.";
  if (file.size > PROOF_MAX_BYTES) return "That screenshot is larger than 5 MB.";
  return null;
}

export async function uploadProof(number: string, phone: string, file: File): Promise<PublicOrder> {
  const body = new FormData();
  body.set("phone", phone);
  body.set("image", file);
  return publicFetch<PublicOrder>(`/api/public/orders/${encodeURIComponent(number)}/payment-proof/`, {
    method: "POST",
    body,
  });
}

/** Upload a payment screenshot for an existing order (order page and tracking page). */
export function ProofUpload({
  number,
  phone,
  onDone,
}: {
  number: string;
  phone: string;
  onDone: (o: PublicOrder) => void;
}) {
  const id = useId();
  const [file, setFile] = useState<File | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const send = async () => {
    if (!file) {
      setErr("Choose the screenshot first.");
      return;
    }
    setState("sending");
    setErr(null);
    try {
      onDone(await uploadProof(number, phone, file));
      setState("done");
    } catch (e) {
      setErr(e instanceof PublicApiError ? e.message : "Couldn't upload. Try again.");
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <p className="sf-alert sf-alert--ok" role="status">
        <CheckCircle2 size={18} aria-hidden /> Screenshot received. We&apos;ll check it and call you.
      </p>
    );
  }
  return (
    <div className="sf-field">
      <label htmlFor={id}>Payment screenshot</label>
      <div className="sf-file">
        <input
          id={id}
          type="file"
          accept={PROOF_TYPES.join(",")}
          aria-describedby={`${id}-hint ${id}-err`}
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setErr(f ? proofProblem(f) : null);
            setFile(f && !proofProblem(f) ? f : null);
          }}
        />
        <button type="button" className="ps-btn" onClick={send} disabled={state === "sending"}>
          <ImageUp size={18} aria-hidden /> {state === "sending" ? "Uploading…" : "Upload"}
        </button>
      </div>
      <small id={`${id}-hint`}>JPG, PNG or WebP, up to 5 MB.</small>
      <span id={`${id}-err`} className="sf-err" role={err ? "alert" : undefined}>
        {err}
      </span>
    </div>
  );
}

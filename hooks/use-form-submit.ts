"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { business } from "@/data/business";

interface ApiReply {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
}

const OFFLINE = `We could not reach our server. Check your connection, or call ${business.phoneDisplay}.`;

/** Posts a form as JSON with the spam-check fields and tracks its result. */
export function useFormSubmit<T extends FieldValues>(url: string, setError: UseFormSetError<T>) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  async function submit(values: object) {
    setStatus("idle");
    let reply: ApiReply;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          referenceCode: honeypot.current?.value ?? "",
          elapsedMs: performance.now() - startedAt.current,
        }),
      });
      reply = await response.json();
    } catch {
      reply = { ok: false, message: OFFLINE };
    }
    if (reply.ok) {
      setStatus("sent");
      return true;
    }
    Object.entries(reply.fieldErrors ?? {}).forEach(([name, text], i) => {
      if (name in values) setError(name as Path<T>, { type: "server", message: text }, { shouldFocus: i === 0 });
    });
    setMessage(reply.message ?? OFFLINE);
    setStatus("error");
    return false;
  }

  return { status, message, submit, honeypot, reset: () => setStatus("idle") };
}

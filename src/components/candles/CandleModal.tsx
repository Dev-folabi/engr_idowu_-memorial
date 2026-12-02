"use client";

import { useState, type FormEvent } from "react";
import { Modal } from "../ui/Modal";
import { CandleFigure } from "../ui/CandleFigure";
import { useToast } from "../ui/Toast";
import { useCandles } from "./CandleProvider";

export function CandleModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { light } = useCandles();
  const toast = useToast();
  const [state, setState] = useState<"idle" | "sending" | "lit">("idle");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const close = () => {
    onClose();
    setTimeout(() => { setState("idle"); setName(""); setError(""); }, 400);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    const res = await light(name);
    if (!res.ok) {
      setState("idle");
      setError(res.error ?? "Please try again.");
      return;
    }
    setState("lit");
    setTimeout(() => {
      close();
      toast("Your candle is now among the others.", true);
    }, 2400);
  };

  return (
    <Modal open={open} onClose={close} label="Light a candle" className={state === "lit" ? "done" : ""}>
      <div className={`candle-stage${state !== "idle" ? " lit" : ""}`}>
        <CandleFigure
          haloStyle={{ bottom: 90, width: 260, height: 260, marginLeft: -130 }}
          candleStyle={{ transform: "translateX(-50%) scale(.85)", transformOrigin: "bottom" }}
        />
      </div>
      <h3>Light a candle</h3>
      {state !== "lit" ? (
        <form onSubmit={submit}>
          <p>A quiet moment for Bene. Leave your name if you wish.</p>
          <label className="sr-only" htmlFor="cmName">Your name (optional)</label>
          <input id="cmName" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" />
          {error && <p role="alert" style={{ color: "#ffd27a" }}>{error}</p>}
          <button className="btn btn-light" type="submit" disabled={state === "sending"}>
            <span className="mini-flame" aria-hidden="true" /> {state === "sending" ? "Lighting…" : "Light it"}
          </button>
        </form>
      ) : (
        <p className="lit-msg" style={{ display: "block" }}>Your candle is lit. Thank you for remembering him.</p>
      )}
    </Modal>
  );
}

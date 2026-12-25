import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { BASKETS, CONTACT, FREQUENCIES, waLink } from "../data/site";

type Mode = "basket" | "farmer" | "question";

const MODES: { id: Mode; label: string }[] = [
  { id: "basket", label: "Order a basket" },
  { id: "farmer", label: "Partner as a farmer" },
  { id: "question", label: "Ask a question" },
];

/* No server needed: the form writes the message, WhatsApp or email sends it. */
const EnquiryForm = () => {
  const start = (useLocation().state ?? {}) as Partial<Record<string, string>>;
  const [mode, setMode] = useState<Mode>((start.mode as Mode) ?? "basket");
  const [f, setF] = useState({
    name: "",
    basket: start.basket ?? "household",
    often: start.often ?? "Weekly",
    town: start.town ?? "",
    crops: "",
    note: "",
  });
  const set = (key: keyof typeof f) => (e: { target: { value: string } }) =>
    setF({ ...f, [key]: e.target.value });

  const basketName = BASKETS.find((b) => b.id === f.basket)?.name;
  const message = [
    `Hello Native Bounty, my name is ${f.name.trim()}.`,
    mode === "basket" && `I would like to order the ${basketName} basket, ${f.often.toLowerCase()}, delivered to ${f.town.trim()}.`,
    mode === "farmer" && `I farm in ${f.town.trim()} and would like to partner with you. I grow: ${f.crops.trim()}.`,
    f.note.trim(),
  ].filter(Boolean).join("\n");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "email") {
      const subject = MODES.find((m) => m.id === mode)!.label;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(waLink(message), "_blank", "noopener");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <fieldset className="pick">
        <legend>What would you like to do?</legend>
        {MODES.map((m) => (
          <label key={m.id}>
            <input type="radio" name="mode" checked={mode === m.id} onChange={() => setMode(m.id)} />
            <span>{m.label}</span>
          </label>
        ))}
      </fieldset>

      {mode === "basket" && (
        <>
          <fieldset className="pick">
            <legend>Which basket?</legend>
            {BASKETS.map((b) => (
              <label key={b.id}>
                <input type="radio" name="basket" value={b.id} checked={f.basket === b.id} onChange={set("basket")} />
                <span>{b.name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="pick">
            <legend>How often?</legend>
            {FREQUENCIES.map((x) => (
              <label key={x}>
                <input type="radio" name="often" value={x} checked={f.often === x} onChange={set("often")} />
                <span>{x}</span>
              </label>
            ))}
          </fieldset>
        </>
      )}

      <label className="field">
        Your name
        <input required autoComplete="name" value={f.name} onChange={set("name")} />
      </label>
      {mode !== "question" && (
        <label className="field">
          {mode === "farmer" ? "Where is your farm?" : "Where should we deliver?"}
          <input required value={f.town} onChange={set("town")} placeholder="Town, estate or area" />
        </label>
      )}
      {mode === "farmer" && (
        <label className="field">
          What do you grow?
          <input required value={f.crops} onChange={set("crops")} placeholder="e.g. managu, terere, nduma" />
        </label>
      )}
      <label className="field">
        {mode === "question" ? "Your question" : "Anything else? (optional)"}
        <textarea rows={3} required={mode === "question"} value={f.note} onChange={set("note")} />
      </label>

      <div className="form__send">
        <button className="btn btn--green" value="whatsapp">Continue on WhatsApp</button>
        <button className="btn btn--line" value="email">Continue by email</button>
      </div>
      <p className="form__hint">Your message opens ready to send. Nothing goes out until you press send there.</p>
    </form>
  );
};

export default EnquiryForm;

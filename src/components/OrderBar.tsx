import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { BASKETS, FREQUENCIES } from "../data/site";
import type { BasketId, Frequency } from "../data/site";

/* Starts an order; the contact page finishes it. */
const OrderBar = () => {
  const [basket, setBasket] = useState<BasketId>("household");
  const [often, setOften] = useState<Frequency>("Weekly");
  const [town, setTown] = useState("");
  const navigate = useNavigate();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/contact", { state: { basket, often, town } });
  };

  return (
    <form className="order" onSubmit={submit} aria-label="Start a basket order">
      <label>
        Basket
        <select value={basket} onChange={(e) => setBasket(e.target.value as BasketId)}>
          {BASKETS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </label>
      <label>
        How often
        <select value={often} onChange={(e) => setOften(e.target.value as Frequency)}>
          {FREQUENCIES.map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>
      <label>
        Your town or estate
        <input value={town} onChange={(e) => setTown(e.target.value)} placeholder="e.g. Nakuru, Milimani" />
      </label>
      <button className="btn btn--forest">Start my order</button>
    </form>
  );
};

export default OrderBar;

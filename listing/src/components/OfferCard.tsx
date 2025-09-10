import React from "react";
import type { Offer } from "../types";

interface OfferCardProps {
  offer: Offer;
}

const OfferCard: React.FC<OfferCardProps> = ({ offer }) => {
  return (
    <div className="offer-card">
      <div className="offer-head">
        <h3 className="offer-title">{offer.title}</h3>
        {offer.isNew && <span className="badge">New</span>}
      </div>
      <p className="offer-desc">{offer.description}</p>
      <div className="offer-footer">
        <div className="price">{offer.currency ?? "USD"} {offer.price.toFixed(2)}</div>
        <div className="tags">{offer.tags?.map(t => <span key={t} className="tag">{t}</span>)}</div>
      </div>
    </div>
  );
};

export default OfferCard;

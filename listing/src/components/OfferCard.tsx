import React from "react";
import type { ListingItem } from "../types";

interface OfferCardProps {
  offer: ListingItem;
}

const OfferCard: React.FC<OfferCardProps> = ({ offer }) => {

  const title = offer.title ?? "Без названия";
  const shortTitle = title.length > 50 ? title.substring(0, 50) + "…" : title;


  let priceDisplay = offer.price;
  if (offer.currency_code === "USD") {
    priceDisplay = `$${offer.price}`;
  } else if (offer.currency_code === "EUR") {
    priceDisplay = `€${offer.price}`;
  } else {
    priceDisplay = `${offer.price} ${offer.currency_code}`;
  }


  let levelClass = "level-medium";
  if (offer.quantity <= 10) {
    levelClass = "level-low";
  } else if (offer.quantity > 20) {
    levelClass = "level-high";
  }

  return (
    <div className="offer-card">
      <a href={offer.url} target="_blank" rel="noreferrer">
        <div className="offer-img">
          {offer.MainImage?.url_570xN ? (
            <img src={offer.MainImage.url_570xN} alt={title} />
          ) : (
            <div className="no-image">Нет изображения</div>
          )}
        </div>
      </a>
      <div className="offer-body">
        <p className="offer-title">{shortTitle}</p>
        <p className="offer-price">{priceDisplay}</p>
        <p className={`offer-quantity ${levelClass}`}>
          {offer.quantity} left
        </p>
      </div>
    </div>
  );
};

export default OfferCard;

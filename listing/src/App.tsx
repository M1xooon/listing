import React from "react";
import listingData from "./data/listingData";
import OfferCard from "./components/OfferCard";
import type { ListingItem } from "./types";

 const App: React.FC = () => {
  return (
    <div className="app">
      <h1>Список предложений</h1>
      <div className="offers-grid">
        {listingData.map((item: ListingItem) => (
          <OfferCard key={item.listing_id} offer={item} />
        ))}
      </div>
    </div>
  );
};

export default App;

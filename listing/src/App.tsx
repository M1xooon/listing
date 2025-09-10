import React from "react";
import type { Offer } from "./types";
import OfferCard from "./components/OfferCard";

const offers: Offer[] = [
  { id: 1, title: "Фриланс-дизайн", description: "Лендинг, логотипы и баннеры", price: 300, currency: "USD", tags: ["design", "freelance"], isNew: true },
  { id: 2, title: "Курсы по React", description: "Интенсивный курс за 6 недель", price: 150, currency: "EUR", tags: ["education"] },
  { id: 3, title: "Настройка сервера", description: "Деплой и конфигурация", price: 200, tags: ["devops","servers"] },
];

const App: React.FC = () => {
  return (
    <div className="app">
      <h1>Список предложений</h1>
      <div className="offers-grid">
        {offers.map(o => <OfferCard key={o.id} offer={o} />)}
      </div>
    </div>
  );
};

export default App;

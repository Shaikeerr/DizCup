import { useEffect, useState } from "react";

export default function App() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCards() {
      try {
        const url = new URL(
          'https://db.ygoprodeck.com/api/v7/cardinfo.php'
        );
        url.searchParams.set('fname', 'Cubic');  

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setCards(result.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  loadCards();
}, []);

if (loading) {
  return <div>Loading...</div>;
}

if (error) {
  return <div>Error: {error}</div>;
}

return (
  <div>
    <h1>Test API de mort la </h1>
    <ul className="card-list">
      {cards.map((card) => (
        <li key={card.id} className="card-item">
          <h2>{card.name}</h2>
          <img src={card.card_images[0].image_url} alt={card.name} />
        </li>
      ))}
    </ul>
  </div>
);
}
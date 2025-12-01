import { useState, useEffect } from 'react';

export function CatFacts() {
  const [facts, setFacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacts = async () => {
      try {
        const response = await fetch('https://catfact.ninja/facts?limit=5');

        if (!response.ok) {
          throw new Error('Failed to fetch cat facts');
        }

        const data = await response.json();

        setFacts(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFacts();
  }, []);

  return (
    <div className='cat-facts'>
      <h2>Cat Facts</h2>

      {loading && <p>Loading...</p>}

      {error && <p className='error'>Error: {error}</p>}

      {!loading && !error && (
        <ul>
          {facts.map((fact, index) => (
            <li key={index}>{fact.fact}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

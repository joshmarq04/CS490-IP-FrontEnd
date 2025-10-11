import { Link } from "react-router-dom";
import "../blockbuster.css";
import { useState } from "react";

type FilmRow = {
  film_id: number;
  title: string;
  release_year: number;
  rating: string;
};

export default function Films() {
  
  const [query, setQuery] = useState("");
  const [by, setBy] = useState<"all" | "title" | "actor" | "genre">("all");
  const [results, setResults] = useState<FilmRow[]>([]);
  const [filmDetails, setFilmDetails] = useState<any | null>(null);

  const search = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const res = await fetch(
      `http://localhost:5000/api/films?query=${encodeURIComponent(query)}&by=${by}`
    );
    const data = await res.json();
    setResults(data);
    setFilmDetails(null);
  };

  const openDetails = async (filmId: number) => {
    const res = await fetch(`http://localhost:5000/api/film/${filmId}`);
    const data = await res.json();
    setFilmDetails(data);
  };
  
  return (
    <div className="page-container">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/customers">Customers</Link>
        <Link to="/films">Films</Link>
      </nav>
        
      <h1>Films</h1>

      {/* Search Card */}
      <div className="card">
        <h2>Search Films</h2>
        <form onSubmit={search}>
          <input
            type="text"
            placeholder="Search by title, actor, or genre"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", marginBottom: 10 }}
          />
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <label htmlFor="by"><strong>Search by:</strong></label>
            <select
              id="by"
              value={by}
              onChange={(e) => setBy(e.target.value as any)}
              style={{ padding: "8px" }}
            >
              <option value="all">All</option>
              <option value="title">Title</option>
              <option value="actor">Actor</option>
              <option value="genre">Genre</option>
            </select>
            <button type="submit">Search</button>
          </div>
        </form>
      </div>

      {/* Results */}
      <div className="card">
        <h2>Results</h2>
        {results.length === 0 ? (
          <p>No results yet. Try a search.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Year</th>
                <th>Rating</th>
                <th>Details</th>
                <th>Rent</th>
              </tr>
            </thead>
            <tbody>
              {results.map((f) => (
                <tr key={f.film_id}>
                  <td>{f.title}</td>
                  <td>{f.release_year || "—"}</td>
                  <td>{f.rating || "—"}</td>
                  <td>
                    <button onClick={() => openDetails(f.film_id)}>View</button>
                  </td>
                  <td>
                    <button
                      onClick={async () => {
                        const input = window.prompt("Enter Customer ID to rent this film to:");
                        if (!input) return;
                        const customerId = parseInt(input, 10);

                        if (Number.isNaN(customerId)) {
                          alert("Please enter a valid numeric Customer ID.");
                          return;
                        }

                        const res = await fetch("http://localhost:5000/api/rent", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ film_id: f.film_id, customer_id: customerId }),
                        });
                        
                        if (res.ok) {
                          const data = await res.json();
                          alert(`Success! Rental #${data.rental_id} created for customer ${customerId}.`);
                        } else {
                          const err = await res.json().catch(() => ({}));
                          alert(err.error || "Failed to create rental.");
                        }
                      }}
                    >
                      Rent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Film Details */}
      {filmDetails && (
        <div className="card" style={{ backgroundColor: "#003366" }}>
          <h2>{filmDetails.title}</h2>
          <p><strong>Description:</strong> {filmDetails.description}</p>
          <p><strong>Release Year:</strong> {filmDetails.release_year}</p>
          <p><strong>Language:</strong> {filmDetails.language}</p>
          <p><strong>Rating:</strong> {filmDetails.rating}</p>
          <p><strong>Length:</strong> {filmDetails.length} min</p>
          <button onClick={() => setFilmDetails(null)}>Close</button>
        </div>
      )}
    </div>
  );
}


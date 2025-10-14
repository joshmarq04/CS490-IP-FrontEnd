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
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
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
    <>
      <h1 className="h4 mb-3">Films</h1>

      {/* Search */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 mb-3">Search Films</h2>
          <form
            className="row g-2 align-items-end"
            onSubmit={(e) => {
              e.preventDefault();
              if (!query.trim() && by !== "all") {
                setErrorMsg("Enter a search term or switch to All.");
                return;
              }
              setErrorMsg("");
              search(e as any);
            }}
            noValidate
          >
            <div className="col-12">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by title, actor, or genre"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  className="form-select"
                  value={by}
                  onChange={(e) => setBy(e.target.value as any)}
                  aria-label="Search by"
                >
                  <option value="all">All</option>
                  <option value="title">Title</option>
                  <option value="actor">Actor</option>
                  <option value="genre">Genre</option>
                </select>
                <button type="submit" className="btn btn-primary fw-semibold">
                  Search
                </button>
              </div>
            </div>
          </form>

          {errorMsg && <div className="alert alert-warning mt-3 py-2 mb-0">{errorMsg}</div>}
          {statusMsg && <div className="alert alert-info mt-2 py-2 mb-0">{statusMsg}</div>}
        </div>
      </div>

          {/* Film Details */}
          {filmDetails && (
            <div className="card shadow-sm mt-4 bg-dark text-white">
              <div className="card-body">
                <h3 className="h5 mb-3">{filmDetails.title}</h3>
                <p className="mb-1">
                  <strong>Description:</strong> {filmDetails.description}
                </p>
                <p className="mb-1">
                  <strong>Release Year:</strong> {filmDetails.release_year}
                </p>
                <p className="mb-1">
                  <strong>Language:</strong> {filmDetails.language}
                </p>
                <p className="mb-1">
                  <strong>Rating:</strong> {filmDetails.rating}
                </p>
                <p className="mb-3">
                  <strong>Length:</strong> {filmDetails.length} min
                </p>
                <button className="btn btn-outline-light btn-sm" onClick={() => setFilmDetails(null)}>
                  Close
                </button>
              </div>
            </div>
          )}      

      {/* Results */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5 mb-3">Results</h2>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Year</th>
                  <th>Rating</th>
                  <th>Details</th>
                  <th>Rent</th>
                </tr>
              </thead>
              <tbody>
                {results.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">
                      No results yet. Try a search.
                    </td>
                  </tr>
                )}

                {results.map((f) => (
                  <tr key={f.film_id}>
                    <td>{f.title}</td>
                    <td>{f.release_year || "—"}</td>
                    <td>{f.rating || "—"}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => openDetails(f.film_id)}
                      >
                        View
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-success"
                        onClick={async () => {
                          const raw = window.prompt("Enter Customer ID to rent this film to:");
                          if (raw === null) return; // user hit Cancel
                          const input = raw.trim();
                          if (input === "") {
                            alert("Please enter a Customer ID.");
                            return;
                          }

                          // numeric and positive integer check
                          const customerId = Number(input);
                          if (!Number.isInteger(customerId) || customerId <= 0) {
                            alert("Please enter a valid numeric Customer ID (positive integer).");
                            return;
                          }

                          try {
                            const res = await fetch("http://localhost:5000/api/rent", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ film_id: f.film_id, customer_id: customerId }),
                            });

                            if (!res.ok) {
                              const err = await res.json().catch(() => ({} as any));
                              if (res.status === 404) alert(err.error || "Customer or film not found.");
                              else if (res.status === 409) alert(err.error || "Film is not available to rent (conflict).");
                              else if (res.status === 400) alert(err.error || "Invalid request.");
                              else alert(err.error || `Failed to create rental. (HTTP ${res.status})`);
                              return;
                            }

                            const data = await res.json();
                            alert(`Success! Rental #${data.rental_id} created for customer ${customerId}.`);
                          } catch {
                            alert("Network error while creating rental. Please try again.");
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
          </div>
        </div>
      </div>
    </>
  );
}
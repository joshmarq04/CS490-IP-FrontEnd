import { useEffect, useState } from "react";
import "../blockbuster.css";

export default function Home() {
    const [topFilms, setTopFilms] = useState<any[]>([]);
    const [topActors, setTopActors] = useState<any[]>([]);
    const [selectedFilm, setSelectedFilm] = useState<any | null>(null);
    const [filmDetails, setFilmDetails] = useState<any | null>(null);
    const [selectedActor, setSelectedActor] = useState<any | null>(null);
    const [actorDetails, setActorDetails] = useState<any | null>(null);


    useEffect(() => {
        fetch("http://localhost:5000/api/top-films")
            .then(res => res.json())
            .then(data => setTopFilms(data))
            .catch(err => console.error("Error fetching top films:", err));

        fetch("http://localhost:5000/api/top-actors")
            .then(res => res.json())
            .then(data => setTopActors(data))
            .catch(err => console.error("Error fetching top actors:", err));
    }, []);

    return (
    <>
    <h1 className="h3 mb-3">Blockbuster Rental</h1>

    {/* Top 5 Films */}
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">Top 5 Rented Films of All Time</h2>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Rank</th>
                <th>Film Title</th>
                <th>Total Rentals</th>
              </tr>
            </thead>
            <tbody>
              {(!topFilms || topFilms.length === 0) && (
                <tr>
                  <td colSpan={3} className="text-center text-muted">No top films found</td>
                </tr>
              )}

              {(topFilms || []).slice(0, 5).map((film, index) => (
                <tr
                  key={film.film_id}
                  style={{ cursor: "pointer" }}
                  onClick={async () => {
                    setSelectedFilm(film);
                    const res = await fetch(`http://localhost:5000/api/film/${film.film_id}`);
                    const data = await res.json();
                    setFilmDetails(data);
                  }}
                >
                  <td>{index + 1}</td>
                  <td>{film.title}</td>
                  <td>{film.rental_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Film Details Card */}
    {filmDetails && (
      <div className="card shadow-sm mb-4 bg-dark text-white">
        <div className="card-body">
          <h2 className="h5 mb-3">{filmDetails.title}</h2>
          <p className="mb-1"><strong>Description:</strong> {filmDetails.description}</p>
          <p className="mb-1"><strong>Release Year:</strong> {filmDetails.release_year}</p>
          <p className="mb-1"><strong>Language:</strong> {filmDetails.language}</p>
          <p className="mb-1"><strong>Rating:</strong> {filmDetails.rating}</p>
          <p className="mb-3"><strong>Length:</strong> {filmDetails.length} min</p>
          <button className="btn btn-outline-light btn-sm" onClick={() => setFilmDetails(null)}>Close</button>
        </div>
      </div>
    )}

    {/* Top 5 Actors */}
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5 mb-3">Top 5 Actors in the Store</h2>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Rank</th>
                <th>Actor Name</th>
                <th>Total Rentals</th>
              </tr>
            </thead>
            <tbody>
              {(!topActors || topActors.length === 0) && (
                <tr>
                  <td colSpan={3} className="text-center text-muted">No top actors found</td>
                </tr>
              )}

              {(topActors || []).slice(0, 5).map((actor, index) => (
                <tr
                  key={actor.actor_id}
                  style={{ cursor: "pointer" }}
                  onClick={async () => {
                    setSelectedActor(actor);
                    const res = await fetch(`http://localhost:5000/api/actor/${actor.actor_id}`);
                    const data = await res.json();
                    setActorDetails(data);
                  }}
                >
                  <td>{index + 1}</td>
                  <td className="text-decoration-underline">
                    {actor.actor_name}
                  </td>
                  <td>{actor.rental_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Actor Details Card */}
        {actorDetails && (
          <div className="card shadow-sm mt-3 bg-dark text-white">
            <div className="card-body">
              <h2 className="h5 mb-3">{actorDetails.actor_name}</h2>
              <p className="mb-1"><strong>Actor ID:</strong> {actorDetails.actor_id}</p>
              <p className="mb-3"><strong>Last Updated:</strong> {actorDetails.last_update}</p>

              <h3 className="h6 mb-2">{actorDetails.actor_name}'s Top 5 Rented Films</h3>

              <div className="table-responsive">
                <table className="table table-sm table-dark align-middle">
                  <thead>
                    <tr>
                      <th>Film Title</th>
                      <th>Total Rentals</th>
                    </tr>
                  </thead>
                  <tbody>
                    {actorDetails.top_films.map((film: any) => (
                      <tr key={film.film_id}>
                        <td>{film.title}</td>
                        <td>{film.rental_count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn btn-outline-light btn-sm" onClick={() => setActorDetails(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  </>
);
}
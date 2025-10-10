import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
        <div className="page-container">
            <nav className="navbar">
                <Link to="/">Home</Link>
                <Link to="/customers">Customers</Link>
                <Link to="/films">Films</Link>
            </nav>

            <h1>Video Rental Store</h1>
        
        <div className="card">
            <h2>Top 5 Rented Films of All Time</h2>
            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Film Title</th>
                        <th>Total Rentals</th>
                    </tr>
                </thead>
                <tbody>
                    {topFilms.map((film, index) => (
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

        {/* Film Details Card */}
        {filmDetails && (
            <div className="card" style={{ marginTop: "20px", backgroundColor: "#003366" }}>
                <h2>{filmDetails.title}</h2>
                <p><strong>Description:</strong> {filmDetails.description}</p>
                <p><strong>Release Year:</strong> {filmDetails.release_year}</p>
                <p><strong>Language:</strong> {filmDetails.language}</p>
                <p><strong>Rating:</strong> {filmDetails.rating}</p>
                <p><strong>Length:</strong> {filmDetails.length} min</p>
                <button onClick={() => setFilmDetails(null)}>Close</button>
            </div>
        )}

        <div className="card">
            <h2>Top 5 Actors in the Store</h2>
            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Actor Name</th>
                        <th>Total Rentals</th>
                    </tr>
                </thead>
                <tbody>
                    {topActors.map((actor, index) => (
                        <tr
                            key={actor.actor_id}
                            style={{ cursor: "pointer"}}
                            onClick={async () => {
                                setSelectedActor(actor);
                                const res = await fetch(`http://localhost:5000/api/actor/${actor.actor_id}`);
                                const data = await res.json();
                                setActorDetails(data);
                            }}
                        >
                            <td>{index + 1}</td>
                            <td style={{ color: "#ffcc00", textDecoration: "underline" }}>{actor.actor_name}</td>
                            <td>{actor.rental_count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Actor Details Card */}
            {actorDetails && (
                <div className="card" style={{ marginTop: "20px", backgroundColor: "#003366" }}>
                    <h2>{actorDetails.actor_name}</h2>
                    <p><strong>Actor ID:</strong> {actorDetails.actor_id}</p>
                    <p><strong>Last Updated:</strong> {actorDetails.last_update}</p>

                    <h3>{actorDetails.actor_name}'s Top 5 Rented Films</h3>
                    <table>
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
                    <button onClick={() => setActorDetails(null)}>Close</button>
                </div>
            )}
        </div>
    </div>
    );
}

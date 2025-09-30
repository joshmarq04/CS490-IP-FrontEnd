import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../blockbuster.css";

export default function Home() {
    const [topFilms, setTopFilms] = useState<any[]>([]);
    const [topActors, setTopActors] = useState<any[]>([]);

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
                        <tr key={film.film_id}>
                            <td>{index + 1}</td>
                            <td>{film.title}</td>
                            <td>{film.rental_count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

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
                        <tr key={actor.actor_id}>
                            <td>{index + 1}</td>
                            <td>{actor.actor_name}</td>
                            <td>{actor.rental_count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
    );
}

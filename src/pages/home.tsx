import { useEffect, useState } from "react";

export default function Home() {
    const [topFilms, setTopFilms] = useState<any[]>([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/top-films")
            .then(res => res.json())
            .then(data => setTopFilms(data))
            .catch(err => console.error("Error fetching top films:", err));
    }, []);

    return (
        <div style={{ padding: "20px" }}>
        <h1>Welcome to the Video Store</h1>

        <section style={{ marginTop: "20px" }}>
            <h2>Top 5 Rented Films of All Time</h2>
            <table border={1} cellPadding={8} style={{ marginTop: "10px", width: "100%" }}>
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
        </section>
        </div>
    );
}

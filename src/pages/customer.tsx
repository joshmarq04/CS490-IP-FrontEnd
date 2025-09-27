import { useEffect, useState } from "react";

export default function Customer() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/customers?page=${page}&search=${search}`)
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error("Error fetching customers:", err));
  }, [page, search]);

  return (
    <div>
        <h1>Customers</h1>

        {/* Search bar */}
        <input
            type="text"
            placeholder="Search by ID, first or last name"
            value={search}
            onChange={e => {
                setSearch(e.target.value);  // triggers new fetch automatically
                setPage(1);                 // reset to first page on new search
            }}
        />

        <button onClick={() => setPage(1)}>Search</button>

        <table border={1} cellPadding={8} style={{ marginTop: "10px" }}>
            <thead>
                <tr>
                    <th>ID</th><th>Name</th><th>Email</th>
                </tr>
            </thead>
            <tbody>
                {customers.map(c => (
                    <tr key={c.customer_id}>
                        <td>{c.customer_id}</td>
                        <td>{c.first_name} {c.last_name}</td>
                        <td>{c.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

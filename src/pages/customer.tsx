import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import "../blockbuster.css";

export default function Customer() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<any | null>(null);
  const [message, setMessage] = useState("");
  const [customerDetails, setCustomerDetails] = useState<any[]>([]);
  const [detailsForCustomer, setDetailsForCustomer] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState("");


  useEffect(() => {
    fetch(`http://localhost:5000/api/customers?page=${page}&search=${search}`)
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error("Error fetching customers:", err));
  }, [page, search]);

  return (
    <div className="page-container">
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/films">Films</Link>
        </nav>

        <h1>Customers</h1>

        {/* Add Customer Form */}
        <div className="card-row">
        <div className="card-small">
            <h2>Add Customer</h2>
            <form
                onSubmit={async e => {
                    e.preventDefault();

                    const form = e.currentTarget;
                    const firstName = (e.currentTarget.elements.namedItem("firstName") as HTMLInputElement).value;
                    const lastName = (e.currentTarget.elements.namedItem("lastName") as HTMLInputElement).value;
                    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;

                    const response = await fetch("http://localhost:5000/api/customers", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ first_name: firstName, last_name: lastName, email }),
                    });

                    if (response.ok) {
                        setMessage("Customer added successfully!");
                        form.reset();
                        setPage(1);
                        setSearch("");
                    } else {
                        setMessage("Failed to add customer.");
                    }
                }}
                >
                <input type="text" name="firstName" placeholder="First Name" required />
                <input type="text" name="lastName" placeholder="Last Name" required />
                <input type="email" name="email" placeholder="Email" required />
                <button type="submit">Add Customer</button>
            </form>
            {message && <p style={{ color: "#ffcc00", marginTop: "10px" }}>{message}</p>}
        </div>

        {/* Search bar */}
        <div className="card-small">
        <h2>Search for Customer</h2>
        <input
            type="text"
            className="search-input"
            placeholder="Search by ID, first or last name"
            value={search}
            onChange={e => {
                setSearch(e.target.value);  // triggers new fetch automatically
                setPage(1);                 // reset to first page on new search
            }}
        />
        </div>
        </div>

        <div className="card">
        <table>
            <thead>
                <tr>
                    <th>ID</th><th>Name</th><th>Email</th><th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {customers.map(c => (
                    <tr key={c.customer_id}>
                        <td>{c.customer_id}</td>
                        <td>{c.first_name} {c.last_name}</td>
                        <td>{c.email}</td>
                        <td>
                            <button onClick={() => setEditingCustomer(c)}>Edit</button>
                            <button
                                style={{ marginLeft: "10px" }}
                                onClick={async () => {
                                    if (!window.confirm(`Delete customer ${c.first_name} ${c.last_name}?`)) return;

                                    await fetch(`http://localhost:5000/api/customers/${c.customer_id}`, {
                                        method: "DELETE",
                                    });

                                    // Refresh list after deletion and reset search bar
                                    setPage(1);
                                    setSearch("");
                                }}
                            >
                                Delete
                            </button>
                            <button
                                style={{ marginLeft: "10px" }}
                                onClick={async () => {
                                    const res = await fetch(`http://localhost:5000/api/customers/${c.customer_id}/details`);
                                    const data = await res.json();
                                    setCustomerDetails(data);
                                    setDetailsForCustomer(c.customer_id);
                                    setStatusMsg("");
                                }}
                            >
                                View Details
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>

        {customerDetails.length > 0 && detailsForCustomer !== null && (
            <div className="card">
                <h2>
                    Rental History — Customer #{detailsForCustomer}{" "}
                    ({customerDetails[0]?.first_name} {customerDetails[0]?.last_name})
                </h2>

                {statusMsg && <p style={{ color: "#ffcc00" }}>{statusMsg}</p>}

                <table>
                    <thead>
                        <tr>
                            <th>Rental ID</th>
                            <th>Film</th>
                            <th>Rented On</th>
                            <th>Returned On</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customerDetails.map((r) => (
                            <tr key={r.rental_id || Math.random()}>
                                <td>{r.rental_id || "—"}</td>
                                <td>{r.film_title || "—"}</td>
                                <td>{r.rental_date ? new Date(r.rental_date).toLocaleDateString() : "—"}</td>
                                <td>{r.return_date ? new Date(r.return_date).toLocaleDateString() : "Not returned"}</td>
                                <td>
                                    {!r.return_date && r.rental_id ? (
                                        <button
                                            onClick={async () => {
                                                const res = await fetch("http://localhost:5000/api/return", {
                                                    method: "POST",
                                                    headers: { "Content-Type": "application/json" },
                                                    body: JSON.stringify({ rental_id: r.rental_id }),
                                                });
                                                if (res.ok) {
                                                    setStatusMsg("✅ Rental marked as returned.");
                                                    // refresh the details view
                                                    const refresh = await fetch(
                                                        `http://localhost:5000/api/customers/${detailsForCustomer}/details`
                                                    );
                                                    const data = await refresh.json();
                                                    setCustomerDetails(data);
                                                } else {
                                                    const err = await res.json().catch(() => ({}));
                                                    setStatusMsg(err.error || "❌ Failed to mark as returned.");
                                                }
                                            }}
                                        >
                                            Mark Returned
                                        </button>
                                    ) : (
                                    "—"
                                     )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="pagination">
                    <button
                        onClick={() => {
                            setCustomerDetails([]);
                            setDetailsForCustomer(null);
                            setStatusMsg("");
                        }}
                    >
                        Close
                    </button>
                </div>
            </div>
        )}


        {editingCustomer && (
            <div className="card">
            <h2>Edit Customer</h2>
            <form
                onSubmit={async e => {
                    e.preventDefault();

                    const firstName = (e.currentTarget.elements.namedItem("firstName") as HTMLInputElement).value;
                    const lastName = (e.currentTarget.elements.namedItem("lastName") as HTMLInputElement).value;
                    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;

                    await fetch(`http://localhost:5000/api/customers/${editingCustomer.customer_id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ first_name: firstName, last_name: lastName, email }),
                    });

                     // Reset after saving
                    setEditingCustomer(null);
                    setPage(1);
                    setSearch("");
                }}
                style={{ display: "flex", gap: "10px", marginTop: "10px" }}
            >
            <input type="text" name="firstName" defaultValue={editingCustomer.first_name} required />
            <input type="text" name="lastName" defaultValue={editingCustomer.last_name} required />
            <input type="email" name="email" defaultValue={editingCustomer.email} required />
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditingCustomer(null)}>Cancel</button>
        </form>
    </div>
)}


      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

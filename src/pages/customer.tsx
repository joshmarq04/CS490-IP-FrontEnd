import { useEffect, useState } from "react";
import "../blockbuster.css";

export default function Customer() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<any | null>(null);
  const [message, setMessage] = useState("");
  const [customerDetails, setCustomerDetails] = useState<any[]>([]);
  const [detailsForCustomer, setDetailsForCustomer] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState("");


  useEffect(() => {
    fetch(`http://localhost:5000/api/customers?page=${page}&search=${search}`)
      .then(res => res.json())
      .then(data => {
        setCustomers(data);
        setHasMore(Array.isArray(data) ? data.length === pageSize : false);
      })
      .catch(err => console.error("Error fetching customers:", err));
  }, [page, search]);

  return (
    <>
        <h1 className="h3 mb-3">Customers</h1>

        <div className="row g-3 mb-4">
            {/* Add Customer */}
            <div className="col-md-6 col-lg-5">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h2 className="h5 mb-3">Add Customer</h2>

                        <form
                            onSubmit={async e => {
                                e.preventDefault();

                                const form = e.currentTarget as HTMLFormElement;
                                let firstName = (form.elements.namedItem("firstName") as HTMLInputElement).value.trim();
                                let lastName  = (form.elements.namedItem("lastName")  as HTMLInputElement).value.trim();
                                let email     = (form.elements.namedItem("email")     as HTMLInputElement).value.trim();

                                if (!firstName || !lastName || !/.+@.+\..+/.test(email)) {
                                    setMessage("Please fill out all fields with a valid email.");
                                    return;
                                }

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
                            <div className="mb-2">
                                <label className="form-label">First name</label>
                                <input type="text" name="firstName" className="form-control" placeholder="First Name" required />
                            </div>
                            <div className="mb-2">
                                <label className="form-label">Last name</label>
                                <input type="text" name="lastName" className="form-control" placeholder="Last Name" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" name="email" className="form-control" placeholder="Email" required pattern=".+@.+\..+" />
                            </div>

                            <button type="submit" className="btn btn-warning fw-semibold">Add Customer</button>
                        </form>

                        {message && <div className="alert alert-info mt-3 py-2 mb-0">{message}</div>}
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="col-md-6 col-lg-7">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h2 className="h5 mb-3">Search for Customer</h2>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by ID, first or last name"
                            value={search}
                            onChange={e => {
                                setSearch(e.target.value);
                                setPage(1);
                             }}
                        />
                    </div>
                </div>
            </div>
        </div>


        <div className="card shadow-sm">
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-dark">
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
                                        <button className="btn btn-sm btn-outline-primary" onClick={() => setEditingCustomer(c)}>Edit</button>
                                        <button
                                            className="btn btn-sm btn-outline-danger ms-2"
                                            onClick={async () => {
                                                if (!window.confirm(`Delete customer ${c.first_name} ${c.last_name}?`)) return;

                                                const delRes = await fetch(`http://localhost:5000/api/customers/${c.customer_id}`, {
                                                    method: "DELETE",
                                                });

                                                if (!delRes.ok) {
                                                    const e = await delRes.json().catch(() => ({ error: "Delete failed" }));
                                                    alert(e.error || "Delete failed");
                                                    return;
                                                }
                
                                                setPage(1);
                                                setSearch("");
                                            }}
                                        >
                                            Delete
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-secondary ms-2"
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
            </div>
        </div>


        {customerDetails.length > 0 && detailsForCustomer !== null && (
            <div className="card shadow-sm mt-4">
                <div className="card-body">
                    <h2 className="h5">
                        Rental History — Customer #{detailsForCustomer}{" "}
                        ({customerDetails[0]?.first_name} {customerDetails[0]?.last_name})
                    </h2>

                    {statusMsg && <div className="alert alert-info mt-2 py-2 mb-3">{statusMsg}</div>}

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-dark">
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
                                                    className="btn btn-sm btn-success"
                                                    onClick={async () => {
                                                        const res = await fetch("http://localhost:5000/api/return", {
                                                            method: "POST",
                                                            headers: { "Content-Type": "application/json" },
                                                            body: JSON.stringify({ rental_id: r.rental_id }),
                                                        });
                                                        if (res.ok) {
                                                            setStatusMsg("Rental marked as returned.");
                                                            const refresh = await fetch(
                                                                `http://localhost:5000/api/customers/${detailsForCustomer}/details`
                                                            );
                                                            const data = await refresh.json();
                                                            setCustomerDetails(data);
                                                            } else {
                                                                const err = await res.json().catch(() => ({}));
                                                                setStatusMsg(err.error || "Failed to mark as returned.");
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
                    </div>

                    <div className="d-flex justify-content-end">
                        <button
                            className="btn btn-outline-secondary"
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


    <nav aria-label="Customers pagination" className="mt-3">
        <ul className="pagination justify-content-center">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage(page - 1)}>Prev</button>
            </li>
            <li className="page-item disabled">
                <span className="page-link">Page {page}</span>
            </li>
            <li className={`page-item ${!hasMore ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
            </li>
        </ul>
    </nav>
</>
);
}
import { useEffect, useState } from "react";

export default function Customer() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<any | null>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/customers?page=${page}&search=${search}`)
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error("Error fetching customers:", err));
  }, [page, search]);

  return (
    <div>
        <h1>Customers</h1>

        {/* Add Customer Form */}
            <h2>Add New Customer</h2>
            <form
                onSubmit={async e => {
                    e.preventDefault();
                    const firstName = (e.currentTarget.elements.namedItem("firstName") as HTMLInputElement).value;
                    const lastName = (e.currentTarget.elements.namedItem("lastName") as HTMLInputElement).value;
                    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;

                    await fetch("http://localhost:5000/api/customers", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ first_name: firstName, last_name: lastName, email }),
                    });

                    // Refresh list after adding
                    setPage(1);
                    setSearch(""); // clear search
                }}
                >
                <input type="text" name="firstName" placeholder="First Name" required />
                <input type="text" name="lastName" placeholder="Last Name" required />
                <input type="email" name="email" placeholder="Email" required />
                <button type="submit">Add Customer</button>
            </form>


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
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        {editingCustomer && (
            <section style={{ marginTop: "20px" }}>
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
    </section>
)}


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

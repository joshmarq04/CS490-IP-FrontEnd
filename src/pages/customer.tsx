import { useState } from "react";

export default function Customer() {
  const mockCustomers = [
    { id: 1, firstName: "Josh", lastName: "Marquez", email: "josh@example.com" },
    { id: 2, firstName: "Ismail", lastName: "Shaikh", email: "ismail@example.com" },
    { id: 3, firstName: "Alex", lastName: "Johnson", email: "alex@example.com" },
    { id: 4, firstName: "Sarah", lastName: "Lee", email: "sarah@example.com" },
    { id: 5, firstName: "Maya", lastName: "Patel", email: "maya@example.com" },
    { id: 6, firstName: "John", lastName: "Doe", email: "john@example.com" },
    { id: 7, firstName: "Emily", lastName: "Smith", email: "emily@example.com" },
    { id: 8, firstName: "Chris", lastName: "Nguyen", email: "chris@example.com" },
    { id: 9, firstName: "Nina", lastName: "Brown", email: "nina@example.com" },
    { id: 10, firstName: "Omar", lastName: "Hassan", email: "omar@example.com" },
  ];

  const [page, setPage] = useState(1);
  const pageSize = 5;

  const startIndex = (page - 1) * pageSize;
  const currentPageCustomers = mockCustomers.slice(startIndex, startIndex + pageSize);

  return (
    <div>
      <h1>Customers</h1>

      <table border={1} cellPadding={8} style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th>
          </tr>
        </thead>
        <tbody>
          {currentPageCustomers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.firstName} {c.lastName}</td>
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
        <button
          onClick={() => setPage(page + 1)}
          disabled={startIndex + pageSize >= mockCustomers.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

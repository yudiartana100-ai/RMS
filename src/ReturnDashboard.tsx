import React, { useState, useEffect } from "react";
import ReturnDetailModal from "./components/ReturnDetailModal";

export default function ReturnDashboard() {
const [returns, setReturns] = useState([
{
id: "RMA-001",
customer: "John Smith",
order: "ORD-2025-12",
date: "2025-10-27",
status: "Pending",
},
{
id: "RMA-002",
customer: "Emily Johnson",
order: "ORD-2025-15",
date: "2025-10-26",
status: "Approved",
},
{
id: "RMA-003",
customer: "Rock Lee",
order: "ORD-2025-22",
date: "2025-10-25",
status: "Completed",
},
]);

const [selectedReturn, setSelectedReturn] = useState(null);

const handleView = (item) => {
setSelectedReturn(item);
};

useEffect(() => {
const link = document.createElement("link");
link.href =
"[https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans:wght@400;500&display=swap](https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans:wght@400;500&display=swap)";
link.rel = "stylesheet";
document.head.appendChild(link);
}, []);

const getStatusColor = (status) => {
switch (status) {
case "Pending":
return "#EAB308";
case "Approved":
return "#2563EB";
case "Completed":
return "#16A34A";
default:
return "#6B7280";
}
};

const handleStatusChange = (id, newStatus) => {
setReturns((prev) =>
prev.map((item) =>
item.id === id ? { ...item, status: newStatus } : item
)
);
};

return (
<div
style={{
fontFamily: "'Open Sans', sans-serif",
backgroundColor: "#f8f9fa",
minHeight: "100vh",
padding: "60px 40px",
}}
>
<h1
style={{
fontFamily: "'Montserrat', sans-serif",
fontWeight: 700,
fontSize: "32px",
marginBottom: "40px",
color: "#002b45",
}}
>
Return Management Dashboard </h1>


  <div
    style={{
      backgroundColor: "#fff",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      padding: "30px",
    }}
  >
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      <thead>
        <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
          <th style={{ padding: "12px" }}>Return ID</th>
          <th style={{ padding: "12px" }}>Customer</th>
          <th style={{ padding: "12px" }}>Order No</th>
          <th style={{ padding: "12px" }}>Date</th>
          <th style={{ padding: "12px" }}>Status</th>
          <th style={{ padding: "12px" }}>Action</th>
        </tr>
      </thead>
      <tbody>
        {returns.map((item) => (
          <tr
            key={item.id}
            style={{
              borderBottom: "1px solid #eee",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#f9fafb")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <td style={{ padding: "12px", fontWeight: 600 }}>{item.id}</td>
            <td style={{ padding: "12px" }}>{item.customer}</td>
            <td style={{ padding: "12px" }}>{item.order}</td>
            <td style={{ padding: "12px" }}>{item.date}</td>
            <td style={{ padding: "12px" }}>
              <span
                style={{
                  backgroundColor: getStatusColor(item.status),
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                {item.status}
              </span>
            </td>
            <td style={{ padding: "12px" }}>
              <select
                value={item.status}
                onChange={(e) =>
                  handleStatusChange(item.id, e.target.value)
                }
                style={{
                  padding: "6px 10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  fontFamily: "'Open Sans', sans-serif",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
              </select>

              <button
                onClick={() => handleView(item)}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "#6F3B75",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  cursor: "pointer",
                }}
              >
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    {selectedReturn && (
      <ReturnDetailModal
        returnItem={selectedReturn}
        onClose={() => setSelectedReturn(null)}
      />
    )}
  </div>
</div>
);
}

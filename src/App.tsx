// src/App.tsx
import React, { useState } from "react";
import ReturnPage from "./ReturnPage";
import ReturnDashboard from "./ReturnDashboard";
import ReturnDetailModal from "./components/ReturnDetailModal";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-[#6F3B75]"></h1>
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className="bg-[#6F3B75] hover:bg-[#5A2E60] text-white px-4 py-2 rounded-md"
        >
          {isAdmin ? "Customer View" : "Admin Dashboard"}
        </button>
      </header>

      <main className="p-8">
        {isAdmin ? <ReturnDashboard /> : <ReturnPage />}
      </main>
    </div>
  );
}

export default App;

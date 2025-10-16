import { useState, useEffect } from "react";
import axios from "axios";

interface Journal {
  _id: string;
  title: string;
  thoughts: "positive" | "negative" | "neutral";
  content: string;
  createdAt: string;
}

function ViewJournalPage() {
  const [journals, setJournals] = useState<Journal[]>([]);
  const [filterDate, setFilterDate] = useState("");

  // Use the correct token key (accessToken) matching your App.js
  const token = localStorage.getItem("accessToken");

  // Fetch journals from backend
  const fetchJournals = async () => {
    if (!token) {
      console.error("No access token found. User must be logged in.");
      return;
    }

    try {
      // Ensure the backend URL matches your Express route
      const res = await axios.get("http://localhost:3000/api/journeling/create", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Adjust response mapping according to backend
      setJournals(res.data.journals || res.data);
    } catch (err) {
      console.error("Error fetching journals:", err.response?.data || err);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  // Filter journals by selected date
  const filteredJournals = filterDate
    ? journals.filter((j) => j.createdAt.startsWith(filterDate))
    : journals;

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto my-7">
      <h1 className="text-3xl font-bold mb-6 text-center mt-20">Your Journals</h1>

      {/* Date Filter */}
      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Filter by date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="w-full border-b border-gray-300 px-2 py-1 focus:outline-none focus:border-gray-500"
        />
      </div>

      {/* Journal List */}
      <div className="space-y-4">
        {filteredJournals.length === 0 ? (
          <p className="text-gray-500">No journals found for this date.</p>
        ) : (
          filteredJournals.map((j) => (
            <div key={j._id} className="p-4 border-b border-gray-200 text-gray-800">
              <p className="text-sm text-gray-400">
                {new Date(j.createdAt).toLocaleString()}
              </p>
              <p className="font-semibold capitalize">{j.thoughts} Thought</p>
              <p>{j.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ViewJournalPage;

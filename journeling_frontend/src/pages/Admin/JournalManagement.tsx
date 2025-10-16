// src/pages/JournalManagement.tsx
import { useState, useEffect } from "react";
import { BarChart3, BookOpen, PenTool, TrendingUp, Users, FileText, MessageSquare, Flag, Settings, Menu, X } from "lucide-react";
import axios from "axios";
import { NavLink } from "react-router-dom";

interface JournalType {
  _id: string;
  title: string;
  createdAt: string;
  thoughts: string;
  mood: string;
  content: string;
}

interface MenuItem {
  id: string;
  icon: any;
  label: string;
}

function JournalManagement() {
  const [journals, setJournals] = useState<JournalType[]>([]);
  const [stats, setStats] = useState({
    totalJournals: 0,
    entriesThisWeek: 0,
    streak: 0,
    mostActiveTag: "",
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const defaultMenuItems: MenuItem[] = [
    { id: "/users", icon: Users, label: "User Management" },
    { id: "/blogmanagement", icon: FileText, label: "Blog Management" },
    { id: "/journals", icon: BookOpen, label: "Journal Management" },
    { id: "/comments", icon: MessageSquare, label: "Comments & Feedback" },
    { id: "/reports", icon: Flag, label: "Reports" },
    { id: "/sitesettings", icon: Settings, label: "Site Settings" },
  ];

  const fetchJournals = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/journalmanagement");
      const data = res.data.journals || [];
      setJournals(data);

      setStats({
        totalJournals: res.data.pagination?.totalEntries || data.length,
        entriesThisWeek: data.filter((j: JournalType) => {
          const created = new Date(j.createdAt);
          const now = new Date();
          const diff = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
          return diff <= 7;
        }).length,
        streak: 0,
        mostActiveTag: data[0]?.thoughts || "",
      });
    } catch (err) {
      console.error("Failed to fetch journals", err);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 pt-20 mt-10">
      {/* Sidebar */}
      <aside
        className={`fixed top-20 bottom-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <NavLink to="/" onClick={() => setSidebarOpen(false)} className="text-xl font-bold hover:text-gray-300">
            Admin Panel
          </NavLink>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-gray-300">
            <X size={24} />
          </button>
        </div>
        <nav className="p-4 overflow-y-auto h-full">
          <ul className="space-y-2">
            {defaultMenuItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={`${item.id}`}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center w-full p-3 rounded-lg transition-colors ${
                      isActive ? "bg-blue-600" : "hover:bg-gray-800"
                    }`
                  }
                >
                  {item.icon && <item.icon size={20} className="mr-3" />}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden ">
        <header className="bg-white shadow-sm relative z-50">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Journal Management</h1>
              <p className="text-sm text-gray-600">Manage and monitor all journals in your system.</p>
            </div>
          </div>
        </header>

        {/* Journal Management Content */}
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 p-8 mt-4">
          {/* Header Section */}
          <header className="flex flex-col sm:flex-row justify-between items-center mb-10">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 sm:mb-0">
              Journal Management
            </h1>
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md">
              + New Journal
            </button>
          </header>

          {/* Stats Overview */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                  <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Journals</p>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalJournals}</h2>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-xl">
                  <PenTool className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Entries This Week</p>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.entriesThisWeek}</h2>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Streak</p>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.streak} Days</h2>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                  <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Most Active Tag</p>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.mostActiveTag}</h2>
                </div>
              </div>
            </div>
          </section>

          {/* Journals List Section */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Recent Journals
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-300">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
                    <th className="px-6 py-3 rounded-l-lg">Title</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3 rounded-r-lg">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {journals.map((journal) => (
                    <tr
                      key={journal._id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <td className="px-6 py-3 font-medium">{journal.title}</td>
                      <td className="px-6 py-3">{new Date(journal.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-3">{journal.thoughts}</td>
                      <td className="px-6 py-3 space-x-3">
                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                          Edit
                        </button>
                        <button className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default JournalManagement;

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MyInformation from "../../MyInformation";
import ProfessionalSidebar from "../../component/Professional Dashboard/ProfessionalSidebar";

export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  role: string;
  __v: number;
}

function ViewProfilePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");

    if (!accessToken) {
      alert("You are not logged in. Redirecting to login page...");
      navigate("/login");
      return;
    }

    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const UserList: IAuthUserList[] = response?.data?.users || [];
        setUsers(UserList);
      } catch (error: unknown) {
        console.error("Error:", error);
        let errors = "An error occurred";
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            alert("Session expired. Please log in again.");
            localStorage.removeItem("accessToken");
            navigate("/login");
            return;
          }
          errors = error?.response?.data?.message || "An error occurred";
        }
        alert(errors);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [navigate]);

  const handleUserClick = (userId: string) => {
    navigate(`/profile/${userId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex">
        <ProfessionalSidebar />
        <div className="flex-1 flex items-center justify-center text-xl text-gray-500">
          Loading users...
        </div>
      </div>
    );
  }

  return (
    <div className="flex mt-30">
      <ProfessionalSidebar />

      <div className="flex-1 min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-slate-900 dark:to-indigo-950">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-xl border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center">
              <div className="inline-block mb-4">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-4 mx-auto">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
                Connected Users
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                Discover and connect with members of our community
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 dark:shadow-indigo-500/20">
                  <div className="flex items-center justify-center w-8 h-8 bg-white/20 backdrop-blur rounded-full">
                    <span className="text-white font-bold text-sm">{users.length}</span>
                  </div>
                  <span className="text-white font-semibold">
                    {users.length === 1 ? "User" : "Users"} Connected
                  </span>
                </div>
                <button
                  onClick={() => navigate("/profile")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-indigo-500 dark:border-indigo-400"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {users.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-16 max-w-lg mx-auto border border-gray-200/50 dark:border-gray-700/50">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <svg
                      className="w-12 h-12 text-indigo-400 dark:text-indigo-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                      />
                    </svg>
                  </div>
                  <div className="absolute inset-0 w-24 h-24 bg-indigo-400/20 rounded-full blur-xl mx-auto"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                  No Users Found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  There are currently no users available in the system.
                </p>
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Check back later for updates
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
              {users.map((user, index) => (
                <div
                  key={user._id}
                  className="animate-fade-in-up transform transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-300"></div>
                    <div className="relative">
                      <MyInformation
                        id={user._id}
                        name={user.name}
                        email={user.email}
                        age={user.age}
                        onClick={() => handleUserClick(user._id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <style>
          {`
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
          }
        `}
        </style>
      </div>
    </div>
  );
}

export default ViewProfilePage;

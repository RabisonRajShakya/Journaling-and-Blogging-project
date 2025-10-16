import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";

function BlogPage() {
    const blogsData = [
        { id: 1, title: "Getting Started with React", description: "Learn the basics of React and start building amazing UIs." },
        { id: 2, title: "Mastering TailwindCSS", description: "Design faster and more consistently using TailwindCSS utilities." },
        { id: 3, title: "Understanding Node.js", description: "Explore how Node.js works under the hood." },
        { id: 4, title: "MongoDB for Beginners", description: "Learn how to structure and query data with MongoDB." },
        { id: 5, title: "Express.js in Action", description: "Build robust backends easily with Express.js framework." },
        { id: 6, title: "Fullstack with MERN", description: "Combine MongoDB, Express, React, and Node for fullstack apps." },
        { id: 7, title: "Deploying to the Cloud", description: "A beginner's guide to deploying apps on cloud platforms." },
        { id: 8, title: "Journeling of the Day", description: "Journeling is the most powerful tools to clear your mind." },
        { id: 9, title: "Getting Started with Next", description: "Learn the basics of Next and start building amazing UIs." },
    ];

    // Load blogs from localStorage if available, otherwise use default
    const [blogs, setBlogs] = useState(() => {
        const savedBlogs = localStorage.getItem("blogs");
        return savedBlogs ? JSON.parse(savedBlogs) : blogsData;
    });
    const [editingId, setEditingId] = useState(null);

    // Sync blogs state to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("blogs", JSON.stringify(blogs));
    }, [blogs]);

    const handleSave = async (blog) => {
        try {
            const token = localStorage.getItem("accessToken");
            if (!token) {
                alert("You must be logged in to save a blog");
                return;
            }

            const decoded = jwtDecode(token);
            const userId = decoded.id || decoded._id;

            const response = await axios.post(
                "http://localhost:3000/api/blog",
                {
                    title: blog.title,
                    content: blog.description,
                    author: userId,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            alert("Blog saved successfully!");
            console.log("Saved blog:", response.data);
            setEditingId(null); // Stop editing after save
        } catch (err) {
            console.error("Error saving blog:", err.response?.data || err);
            alert(err.response?.data?.message || "Failed to save blog");
        }
    };

    const handleEdit = (id) => {
        setEditingId(id);
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    const handleChange = (id, field, value) => {
        setBlogs(blogs.map((blog) => (blog.id === id ? { ...blog, [field]: value } : blog)));
    };

    const handleView = (blog) => {
        alert(`Title: ${blog.title}\n\nDescription: ${blog.description}`);
    };

    // Get blog statistics
    const totalBlogs = blogs.length;
    const recentBlogs = blogs.slice(0, 3);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                    <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 py-24">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 mt-7">
                            <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">Latest Blogs</span>
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                            Discover insights, tutorials, and stories from the world of technology and development. Share your knowledge and learn
                            from the community.
                        </p>

                        {/* Stats */}
                        <div className="flex justify-center items-center gap-8 text-white">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-cyan-300">{totalBlogs}</div>
                                <div className="text-sm text-blue-200">Total Blogs</div>
                            </div>
                            <div className="w-px h-12 bg-blue-400 opacity-50"></div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-cyan-300">{recentBlogs.length}</div>
                                <div className="text-sm text-blue-200">Featured</div>
                            </div>
                            <div className="w-px h-12 bg-blue-400 opacity-50"></div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-cyan-300">∞</div>
                                <div className="text-sm text-blue-200">Possibilities</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                {/* Featured Blogs Section */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Articles</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Handpicked articles covering the latest trends and technologies in web development
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3 mb-12">
                        {recentBlogs.map((blog, index) => (
                            <div
                                key={`featured-${blog.id}`}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 border border-gray-100"
                            >
                                <div
                                    className={`h-2 bg-gradient-to-r ${index === 0
                                            ? "from-blue-500 to-purple-600"
                                            : index === 1
                                                ? "from-green-500 to-blue-500"
                                                : "from-purple-500 to-pink-500"
                                        }`}
                                ></div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div
                                            className={`w-2 h-2 rounded-full ${index === 0 ? "bg-blue-500" : index === 1 ? "bg-green-500" : "bg-purple-500"
                                                }`}
                                        ></div>
                                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Featured</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{blog.title}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-3">{blog.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">5 min read</span>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">Read More →</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* All Blogs Section */}
                <div>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">All Articles</h2>
                            <p className="text-gray-600">Browse through our complete collection of articles and tutorials</p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14-7l-7 7-7-7m14 18l-7-7-7 7" />
                            </svg>
                            Showing {blogs.length} articles
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {blogs.map((blog, index) => (
                            <div
                                key={blog.id}
                                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                            >
                                {/* Card Header with Gradient */}
                                <div
                                    className={`h-1 bg-gradient-to-r ${index % 6 === 0
                                            ? "from-blue-500 to-cyan-500"
                                            : index % 6 === 1
                                                ? "from-green-500 to-emerald-500"
                                                : index % 6 === 2
                                                    ? "from-purple-500 to-pink-500"
                                                    : index % 6 === 3
                                                        ? "from-orange-500 to-red-500"
                                                        : index % 6 === 4
                                                            ? "from-indigo-500 to-purple-500"
                                                            : "from-pink-500 to-rose-500"
                                        }`}
                                ></div>

                                {/* Card Content */}
                                <div className="p-6">
                                    {/* Blog Meta Info */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center ${index % 6 === 0
                                                        ? "bg-blue-100"
                                                        : index % 6 === 1
                                                            ? "bg-green-100"
                                                            : index % 6 === 2
                                                                ? "bg-purple-100"
                                                                : index % 6 === 3
                                                                    ? "bg-orange-100"
                                                                    : index % 6 === 4
                                                                        ? "bg-indigo-100"
                                                                        : "bg-pink-100"
                                                    }`}
                                            >
                                                <svg
                                                    className={`w-4 h-4 ${index % 6 === 0
                                                            ? "text-blue-600"
                                                            : index % 6 === 1
                                                                ? "text-green-600"
                                                                : index % 6 === 2
                                                                    ? "text-purple-600"
                                                                    : index % 6 === 3
                                                                        ? "text-orange-600"
                                                                        : index % 6 === 4
                                                                            ? "text-indigo-600"
                                                                            : "text-pink-600"
                                                        }`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="text-sm text-gray-500">Article #{blog.id}</div>
                                        </div>
                                        {editingId === blog.id && (
                                            <div className="flex items-center gap-1">
                                                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                                                <span className="text-xs text-orange-600 font-medium">Editing</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Blog Content */}
                                    {editingId === blog.id ? (
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                                                <input
                                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    value={blog.title}
                                                    onChange={(e) => handleChange(blog.id, "title", e.target.value)}
                                                    placeholder="Enter blog title..."
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                                <textarea
                                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                                                    rows={4}
                                                    value={blog.description}
                                                    onChange={(e) => handleChange(blog.id, "description", e.target.value)}
                                                    placeholder="Enter blog description..."
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="mb-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                                                {blog.title}
                                            </h3>
                                            <p className="text-gray-600 line-clamp-3 leading-relaxed">{blog.description}</p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                                        <button
                                            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                            onClick={() => handleSave(blog)}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v1m1 0h4m-4 0a1 1 0 01-1-1V6a1 1 0 011-1h4a1 1 0 011 1v1a1 1 0 01-1 1m-4 0v2"
                                                />
                                            </svg>
                                            Save
                                        </button>

                                        {editingId === blog.id ? (
                                            <button
                                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
                                                onClick={handleCancel}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                                Cancel
                                            </button>
                                        ) : (
                                            <button
                                                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                                onClick={() => handleEdit(blog.id)}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                    />
                                                </svg>
                                                Edit
                                            </button>
                                        )}

                                        <button
                                            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                            onClick={() => handleView(blog)}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                />
                                            </svg>
                                            View
                                        </button>
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA Section */}
                <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-100">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to Share Your Story?</h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            Join our community of writers and developers. Share your knowledge, experiences, and insights with developers around the
                            world.
                        </p>
                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Start Writing
                        </button>
                    </div>
                </div>
            </div>

            <style tsx>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
}

export default BlogPage;

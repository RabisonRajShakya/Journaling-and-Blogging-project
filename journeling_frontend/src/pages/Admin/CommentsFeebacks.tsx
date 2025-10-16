import { useState, useEffect } from "react";
import { Send, Trash2, Users, FileText, BookOpen, MessageSquare, Flag, Settings, X, Menu } from "lucide-react";
import axios from "axios";
import { NavLink } from "react-router-dom";

interface CommentType {
  id: string;
  userId: string;
  author: string;
  profile?: string;
  content: string;
  journalId?: string;
  blogId?: string;
  likes: number;
  isOwner: boolean;
  Name: string;
  isDeleted?: boolean;
}

interface FeedbackType {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  comment: string;
  rating: number;
  status: "Pending" | "Reviewed" | "Resolved";
  submittedAt: string;
  isDeleted?: boolean;
}

function CommentsFeebacks({ journalId, blogId }: { journalId?: string; blogId?: string }) {
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState<CommentType[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [feedbacks, setFeedbacks] = useState<FeedbackType[]>([]);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const accessToken = localStorage.getItem("accessToken");

  // ----------- COMMENTS API ----------
  const fetchComments = async () => {
    setLoadingComments(true);
    try {
      const params: any = {};
      if (journalId) params.journalId = journalId;
      if (blogId) params.blogId = blogId;

      const res = await axios.get("http://localhost:3000/api/comments", { params });
      setComments(res.data.comments || []);
    } catch (err) {
      console.error("Failed to fetch comments", err);
    } finally {
      setLoadingComments(false);
    }
  };

  const postComment = async () => {
    if (!accessToken) return alert("You must be logged in to post a comment!");
    if (!newComment.trim()) return alert("Comment cannot be empty!");

    if (!journalId && !blogId) {
      alert("Cannot post comment: No journalId or blogId provided");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/api/comments",
        {
          content: newComment,
          journalId: journalId || undefined,
          blogId: blogId || undefined,
        },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      setNewComment("");
      fetchComments();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to post comment");
    }
  };

  const deleteComment = async (id: string) => {
    if (!accessToken) return alert("You must be logged in to delete a comment!");
    if (!window.confirm("Delete this comment?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/comments/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      fetchComments();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to delete comment");
    }
  };

  // ----------- FEEDBACK API ----------
  const fetchFeedbacks = async () => {
    setLoadingFeedbacks(true);
    try {
      const res = await axios.get("http://localhost:3000/api/feedback/all", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setFeedbacks(res.data || []);
    } catch (err) {
      console.error("Failed to fetch feedbacks", err);
    } finally {
      setLoadingFeedbacks(false);
    }
  };

  const postFeedback = async (feedbackData: {
    userId: string;
    userName: string;
    userEmail: string;
    comment: string;
    rating: number;
  }) => {
    if (!accessToken) return alert("You must be logged in to submit feedback!");
    try {
      await axios.post("http://localhost:3000/api/feedback/create", feedbackData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      fetchFeedbacks();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to submit feedback");
    }
  };

  const deleteFeedback = async (id: string) => {
    if (!accessToken) return alert("You must be logged in to delete feedback!");
    if (!window.confirm("Delete this feedback?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/feedback/delete/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      fetchFeedbacks();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to delete feedback");
    }
  };

  useEffect(() => {
    fetchComments();
    fetchFeedbacks();
  }, [journalId, blogId]);

  const defaultMenuItems = [
    { id: "/users", icon: Users, label: "User Management" },
    { id: "/blogmanagement", icon: FileText, label: "Blog Management" },
    { id: "/journals", icon: BookOpen, label: "Journal Management" },
    { id: "/comments", icon: MessageSquare, label: "Comments & Feedback" },
    { id: "/reports", icon: Flag, label: "Reports" },
    { id: "/sitesettings", icon: Settings, label: "Site Settings" },
  ];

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
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm relative z-50">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Comments & Feedback</h1>
              <p className="text-sm text-gray-600">Share your thoughts and connect with the journaling community</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Comment Input */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 dark:border-gray-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  Y
                </div>
                <div className="flex-1">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts on this journal entry..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition"
                  />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Be kind and respectful</span>
                    <button
                      onClick={postComment}
                      className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg flex items-center gap-2 font-medium transition-all transform hover:scale-105 shadow-md"
                    >
                      <Send className="w-4 h-4" /> Post Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {loadingComments ? (
                <p>Loading comments...</p>
              ) : comments.length === 0 ? (
                <p>No comments yet</p>
              ) : (
                comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                        {comment.profile}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-base">{comment.author}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{comment.date}</p>
                          </div>
                          {comment.isOwner && (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => deleteComment(comment.id)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">{comment.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Feedback List */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Feedback</h2>
              {loadingFeedbacks ? (
                <p>Loading feedback...</p>
              ) : feedbacks.length === 0 ? (
                <p>No feedback yet</p>
              ) : (
                feedbacks.map((f) => (
                  <div
                    key={f.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 mb-4"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{f.userName} ({f.userEmail})</div>
                      <button onClick={() => deleteFeedback(f.id)} className="text-red-500 text-sm">Delete</button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{f.comment}</p>
                    <div className="text-sm text-gray-500 mt-1">
                      Rating: {f.rating} | Status: {f.status} | Submitted: {new Date(f.submittedAt).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CommentsFeebacks;

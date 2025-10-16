import { useState, useEffect } from "react";
import axios from "axios";
import { BookOpen, Calendar, Search, Filter, Plus, MoreVertical, Edit, Trash2, Lock, Heart, Eye, Clock, Star, SortDesc, Share2 } from "lucide-react";
import ProfessionalSidebar from "../../component/Professional Dashboard/ProfessionalSidebar";

// ✅ Define Journal interface
interface Journal {
	_id: string;
	title: string;
	content: string;
	createdAt: string;
	isFavorite?: boolean;
}

function MyJournals() {
	const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
	const [filterBy, setFilterBy] = useState<string>("all");
	const [sortBy, setSortBy] = useState<string>("recent");
	const [journals, setJournals] = useState<Journal[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [newTitle, setNewTitle] = useState<string>("");
	const [newContent, setNewContent] = useState<string>("");
	const [editingJournal, setEditingJournal] = useState<Journal | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");

	const token = localStorage.getItem("accessToken");

	// ✅ Fetch journals
	const fetchJournals = async (query = "") => {
		try {
			setLoading(true);
			const response = await axios.get<Journal[]>("http://localhost:3000/api/myJournal", {
				headers: { Authorization: `Bearer ${token}` },
			});
			setJournals(response.data);
		} catch (error) {
			console.error("Error fetching journals:", error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchJournals();
	}, []);

	// ✅ Create or update a journal
	const handleCreateOrUpdateJournal = async () => {
		if (!newTitle.trim() || !newContent.trim()) return alert("Title and content are required");

		try {
			if (editingJournal) {
				// Update existing journal
				await axios.put(
					`http://localhost:3000/api/myJournal/${editingJournal._id}`,
					{ title: newTitle, content: newContent },
					{ headers: { Authorization: `Bearer ${token}` } }
				);
			} else {
				// Create new journal
				await axios.post(
					"http://localhost:3000/api/myJournal",
					{ title: newTitle, content: newContent, type: "journal"},
					{ headers: { Authorization: `Bearer ${token}` } }
				);
			}

			setNewTitle("");
			setNewContent("");
			setEditingJournal(null);
			fetchJournals();
		} catch (error) {
			console.error("Error saving journal:", error);
		}
	};

	// ✅ Delete journal
	const handleDelete = async (id: string) => {
		if (!window.confirm("Are you sure you want to delete this journal?")) return;
		try {
			await axios.delete(`http://localhost:3000/api/myJournal/${id}`, {
				headers: { Authorization: `Bearer ${token}` },
			});
			setJournals(journals.filter((j) => j._id !== id));
		} catch (error) {
			console.error("Error deleting journal:", error);
		}
	};

	// ✅ Mark as favorite
	const handleToggleFavorite = async (id: string) => {
		try {
			const updated = journals.map((j) => (j._id === id ? { ...j, isFavorite: !j.isFavorite } : j));
			setJournals(updated);

			// Save favorites to localStorage
			const favoriteIds = updated.filter((j) => j.isFavorite).map((j) => j._id);
			localStorage.setItem("favoriteJournals", JSON.stringify(favoriteIds));

			await axios.put(`http://localhost:3000/api/myJournal/${id}/favorite`, {}, { headers: { Authorization: `Bearer ${token}` } });
		} catch (error) {
			console.error("Error toggling favorite:", error);
		}
	};

	const stats = [
		{ label: "Total Journals", value: journals.length, icon: BookOpen },
		{ label: "This Month", value: journals.length, icon: Calendar },
		{
			label: "Total Words",
			value: journals.reduce((a, j) => a + (j.content?.split(" ").length || 0), 0),
			icon: Edit,
		},
		{ label: "Favorites", value: journals.filter((j) => j.isFavorite).length, icon: Star },
	];

	if (loading) {
		return <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">Loading Journals...</div>;
	}

	return (
		<div className="flex mt-30">
			<ProfessionalSidebar />

			<div className="flex-1 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
				<div className="bg-white border-b border-gray-200 shadow-sm">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
							<div>
								<h1 className="text-3xl font-bold text-gray-900 mb-1">My Journals</h1>
								<p className="text-gray-600">Your personal collection of thoughts and reflections</p>
							</div>
							<button
								onClick={() => {
									setEditingJournal(null);
									setNewTitle("");
									setNewContent("");
									const modal = document.getElementById("journalModal") as HTMLDialogElement;
									modal.showModal();
								}}
								className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors shadow-md flex items-center gap-2 justify-center"
							>
								<Plus className="w-5 h-5" />
								New Journal Entry
							</button>
						</div>

						{/* Search and Filters */}
						<div className="flex flex-col md:flex-row gap-3">
							<div className="flex-1 relative">
								<Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
								<input
									type="text"
									placeholder="Search your journals..."
									className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
								/>
							</div>

							<div className="flex gap-3">
								<button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2 font-medium text-gray-700">
									<Filter className="w-5 h-5" />
									<span className="hidden sm:inline">Filter</span>
								</button>

								<button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2 font-medium text-gray-700">
									<SortDesc className="w-5 h-5" />
									<span className="hidden sm:inline">Sort</span>
								</button>

								<div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
									<button
										onClick={() => setViewMode("grid")}
										className={`px-4 py-2 rounded-md font-medium transition text-sm ${
											viewMode === "grid" ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
										}`}
									>
										Grid
									</button>
									<button
										onClick={() => setViewMode("list")}
										className={`px-4 py-2 rounded-md font-medium transition text-sm ${
											viewMode === "list" ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
										}`}
									>
										List
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Stats */}
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
						{stats.map((stat, idx) => (
							<div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition">
								<div className="flex items-center gap-3 mb-2">
									<div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
										<stat.icon className="w-5 h-5 text-purple-600" />
									</div>
									<p className="text-2xl font-bold text-gray-900">{stat.value}</p>
								</div>
								<p className="text-sm text-gray-600">{stat.label}</p>
							</div>
						))}
					</div>

					{/* Journal List */}
					<div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
						{journals.map((journal) => (
							<div
								key={journal._id}
								className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
							>
								<div className="bg-gradient-to-br from-purple-400 to-indigo-500 p-6 relative">
									<div className="flex items-start justify-between mb-4">
										<span className="text-3xl drop-shadow-md">📝</span>
										<button
											className="w-8 h-8 bg-white/90 hover:bg-white rounded-lg flex items-center justify-center transition opacity-0 group-hover:opacity-100"
											onClick={() => handleToggleFavorite(journal._id)}
										>
											<Heart
												className={`w-4 h-4 ${journal.isFavorite ? "text-red-500" : "text-gray-600"}`}
												fill={journal.isFavorite ? "currentColor" : "none"}
											/>
										</button>
									</div>
									<h3 className="text-xl font-bold text-white mb-2 drop-shadow-md line-clamp-1">{journal.title}</h3>
									<div className="flex items-center gap-2 text-sm text-white/90 drop-shadow">
										<Calendar className="w-4 h-4" />
										<span>{new Date(journal.createdAt).toLocaleDateString()}</span>
									</div>
								</div>

								<div className="p-6">
									<p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">{journal.content}</p>

									<div className="flex items-center justify-between pt-4 border-t border-gray-100">
										<span className="text-gray-500 text-sm flex items-center gap-1">
											<Clock className="w-4 h-4" />
											{new Date(journal.createdAt).toLocaleTimeString()}
										</span>
										<div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
											<button
												className="p-2 hover:bg-purple-50 rounded-lg transition text-purple-600"
												onClick={() => {
													setEditingJournal(journal);
													setNewTitle(journal.title);
													setNewContent(journal.content);
													const modal = document.getElementById("journalModal") as HTMLDialogElement;
													modal.showModal();
												}}
											>
												<Edit className="w-4 h-4" />
											</button>
											<button className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600">
												<Share2 className="w-4 h-4" />
											</button>
											<button
												className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
												onClick={() => handleDelete(journal._id)}
											>
												<Trash2 className="w-4 h-4" />
											</button>
										</div>
									</div>
								</div>
							</div>
						))}
						{journals.length === 0 && <p className="text-gray-500 text-center text-sm">No journals found.</p>}
					</div>
				</div>
			</div>

			{/* Modal for Add/Edit */}
			<dialog id="journalModal" className="rounded-xl p-6 w-96">
				<h2 className="text-xl font-bold mb-4">{editingJournal ? "Edit Journal" : "New Journal Entry"}</h2>
				<input
					type="text"
					placeholder="Title"
					value={newTitle}
					onChange={(e) => setNewTitle(e.target.value)}
					className="w-full p-2 border border-gray-300 rounded mb-3"
				/>
				<textarea
					placeholder="Write your thoughts..."
					value={newContent}
					onChange={(e) => setNewContent(e.target.value)}
					className="w-full p-2 border border-gray-300 rounded mb-3"
					rows={4}
				/>
				<div className="flex justify-end gap-2">
					<button
						className="px-4 py-2 bg-gray-200 rounded"
						onClick={() => (document.getElementById("journalModal") as HTMLDialogElement).close()}
					>
						Cancel
					</button>
					<button
						className="px-4 py-2 bg-purple-600 text-white rounded"
						onClick={() => {
							handleCreateOrUpdateJournal();
							(document.getElementById("journalModal") as HTMLDialogElement).close();
						}}
					>
						{editingJournal ? "Update" : "Create"}
					</button>
				</div>
			</dialog>
		</div>
	);
}

export default MyJournals;

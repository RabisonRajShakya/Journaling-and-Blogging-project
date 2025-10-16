import { useState, useEffect } from "react";
import { Search, MoreVertical, Edit, Trash2, Plus, Download } from "lucide-react";
import axios from "axios";

interface Blog {
	id: string;
	title: string;
	author: string;
	category: string;
	status: "Published" | "Draft" | "Archived";
	tags: string[];
	views?: number;
	comments?: number;
	publishDate: string;
	lastModified: string;
}

export default function BlogManagement() {
	const [blogs, setBlogs] = useState<Blog[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [filterStatus, setFilterStatus] = useState<string>("all");
	const [filterCategory, setFilterCategory] = useState<string>("all");
	const [selectedBlogs, setSelectedBlogs] = useState<Set<string>>(new Set());
	const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

	// Add blog modal state
	const [showAddModal, setShowAddModal] = useState(false);
	const [newBlogTitle, setNewBlogTitle] = useState("");
	const [newBlogAuthor, setNewBlogAuthor] = useState("");
	const [newBlogCategory, setNewBlogCategory] = useState("");
	const [newBlogStatus, setNewBlogStatus] = useState("Draft");
	const [newBlogTags, setNewBlogTags] = useState<string[]>([]);
	const [newBlogPublishDate, setNewBlogPublishDate] = useState<string>(new Date().toISOString().split("T")[0]);
	const [newBlogLastModified, setNewBlogLastModified] = useState<string>(new Date().toISOString().split("T")[0]);

	// Fetch blogs from backend
	const fetchBlogs = async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await axios.get("http://localhost:3000/api/blogManagement", {
				params: { search: searchQuery },
			});
			setBlogs(response.data);
		} catch (err) {
			setError("Failed to fetch blogs.");
		} finally {
			setLoading(false);
		}
	};

	// Delete a blog by ID
	const deleteBlogById = async (id: string) => {
		await axios.delete(`http://localhost:3000/api/blogManagement/${id}`);
	};

	// ✅ FIXED — ensures data loads correctly even after navigation without refresh
	useEffect(() => {
		fetchBlogs();
	}, [window.location.pathname]);
	// ✅ END FIX

	// Debounced search
	useEffect(() => {
		const delayDebounce = setTimeout(() => {
			fetchBlogs();
		}, 500);
		return () => clearTimeout(delayDebounce);
	}, [searchQuery]);

	const handleDeleteBlog = async (id: string) => {
		if (!window.confirm("Are you sure you want to delete this blog?")) return;
		try {
			await deleteBlogById(id);
			setBlogs(blogs.filter((b) => b.id !== id));
		} catch (err) {
			alert("Failed to delete blog.");
		}
	};

	const handleSelectAll = (checked: boolean) => {
		if (checked) setSelectedBlogs(new Set(blogs.map((b) => b.id)));
		else setSelectedBlogs(new Set());
	};

	const handleSelectBlog = (blogId: string, checked: boolean) => {
		const newSelected = new Set(selectedBlogs);
		if (checked) newSelected.add(blogId);
		else newSelected.delete(blogId);
		setSelectedBlogs(newSelected);
	};

	const handleAddBlog = async () => {
		if (!newBlogTitle || !newBlogAuthor) return alert("Enter title and author!");
		try {
			const response = await axios.post("http://localhost:3000/api/blogManagement", {
				title: newBlogTitle,
				author: newBlogAuthor,
				category: newBlogCategory,
				status: newBlogStatus,
				tags: newBlogTags,
				publishDate: newBlogPublishDate,
				lastModified: newBlogLastModified,
			});
			setBlogs([...blogs, response.data]);
			setShowAddModal(false);
			setNewBlogTitle("");
			setNewBlogAuthor("");
			setNewBlogCategory("");
			setNewBlogStatus("Draft");
			setNewBlogTags([]);
			setNewBlogPublishDate(new Date().toISOString().split("T")[0]);
			setNewBlogLastModified(new Date().toISOString().split("T")[0]);
		} catch (err) {
			alert("Failed to add blog.");
		}
	};

	const handleExport = () => {
		if (!blogs.length) return alert("No blogs to export!");
		const csvContent = [
			["Title", "Author", "Category", "Status", "Tags", "Publish Date", "Last Modified"],
			...blogs.map((b) => [b.title, b.author, b.category, b.status, b.tags.join(";"), b.publishDate, b.lastModified]),
		]
			.map((e) => e.join(","))
			.join("\n");

		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const link = document.createElement("a");
		link.href = URL.createObjectURL(blob);
		link.setAttribute("download", "blogs_export.csv");
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	const filteredBlogs = blogs.filter((blog) => {
		const matchesSearch =
			blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || blog.author.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesStatus = filterStatus === "all" || blog.status === filterStatus;
		const matchesCategory = filterCategory === "all" || blog.category === filterCategory;
		return matchesSearch && matchesStatus && matchesCategory;
	});

	const getStatusColor = (status: string) => {
		switch (status) {
			case "Published":
				return "bg-green-100 text-green-800";
			case "Draft":
				return "bg-gray-100 text-gray-800";
			case "Archived":
				return "bg-red-100 text-red-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	return (
		<div className="p-6 bg-gray-50 min-h-screen">
			{/* Header */}
			<div className="mb-6">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">Blog Management</h1>
				<p className="text-gray-600">Manage and monitor all blog posts</p>
			</div>

			{/* Filters & Actions */}
			<div className="bg-white rounded-lg shadow mb-6">
				<div className="p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
					{/* Search */}
					<div className="flex-1 max-w-md relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
						<input
							type="text"
							placeholder="Search blogs by title or author..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{/* Filters */}
					<div className="flex gap-2">
						<select
							value={filterStatus}
							onChange={(e) => setFilterStatus(e.target.value)}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						>
							<option value="all">All Status</option>
							<option value="Published">Published</option>
							<option value="Draft">Draft</option>
							<option value="Archived">Archived</option>
						</select>

						<input
							type="text"
							placeholder="Filter by category..."
							value={filterCategory}
							onChange={(e) => setFilterCategory(e.target.value)}
							className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{/* Action Buttons */}
					<div className="flex gap-2">
						<button
							className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
							onClick={() => setShowAddModal(true)}
						>
							<Plus size={18} />
							<span>New Blog</span>
						</button>
						<button
							className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
							onClick={handleExport}
						>
							<Download size={18} />
							<span>Export</span>
						</button>
					</div>
				</div>

				{/* Bulk Actions */}
				{selectedBlogs.size > 0 && (
					<div className="p-4 bg-blue-50 border-b border-blue-200 flex items-center justify-between">
						<span className="text-sm text-blue-900 font-medium">{selectedBlogs.size} blog(s) selected</span>
						<div className="flex gap-2">
							<button className="px-3 py-1 text-sm bg-white border border-blue-300 text-blue-700 rounded hover:bg-blue-50">
								Publish
							</button>
							<button className="px-3 py-1 text-sm bg-white border border-red-300 text-red-700 rounded hover:bg-red-50">Delete</button>
						</div>
					</div>
				)}

				{/* Blogs Table */}
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3">
									<input
										type="checkbox"
										checked={selectedBlogs.size === blogs.length && blogs.length > 0}
										onChange={(e) => handleSelectAll(e.target.checked)}
										className="rounded border-gray-300"
									/>
								</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Title</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Author</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Tags</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Publish Date</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Last Modified</th>
								<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredBlogs.map((blog) => (
								<tr key={blog.id} className="hover:bg-gray-50">
									<td className="px-6 py-4">
										<input
											type="checkbox"
											checked={selectedBlogs.has(blog.id)}
											onChange={(e) => handleSelectBlog(blog.id, e.target.checked)}
											className="rounded border-gray-300"
										/>
									</td>
									<td className="px-6 py-4 text-sm text-gray-900">{blog.title}</td>
									<td className="px-6 py-4 text-sm text-gray-900">{blog.author}</td>
									<td className="px-6 py-4 text-sm text-gray-900">{blog.category}</td>
									<td className="px-6 py-4">
										<span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(blog.status)}`}>
											{blog.status}
										</span>
									</td>
									<td className="px-6 py-4 text-sm text-gray-900">{blog.tags.join(", ")}</td>
									<td className="px-6 py-4 text-sm text-gray-500">{blog.publishDate}</td>
									<td className="px-6 py-4 text-sm text-gray-500">{blog.lastModified}</td>
									<td className="px-6 py-4">
										<div className="relative">
											<button
												onClick={() => setShowActionMenu(showActionMenu === blog.id ? null : blog.id)}
												className="p-1 hover:bg-gray-100 rounded"
											>
												<MoreVertical size={18} className="text-gray-600" />
											</button>
											{showActionMenu === blog.id && (
												<div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
													<button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
														<Edit size={16} /> Edit
													</button>
													<button
														onClick={() => handleDeleteBlog(blog.id)}
														className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600"
													>
														<Trash2 size={16} /> Delete
													</button>
												</div>
											)}
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Add Blog Modal */}
			{showAddModal && (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
					<div className="bg-white p-6 rounded-lg w-96">
						<h2 className="text-lg font-bold mb-4">Add New Blog</h2>
						<input
							type="text"
							placeholder="Title"
							value={newBlogTitle}
							onChange={(e) => setNewBlogTitle(e.target.value)}
							className="w-full mb-3 p-2 border rounded"
						/>
						<input
							type="text"
							placeholder="Author"
							value={newBlogAuthor}
							onChange={(e) => setNewBlogAuthor(e.target.value)}
							className="w-full mb-3 p-2 border rounded"
						/>
						<input
							type="text"
							placeholder="Category"
							value={newBlogCategory}
							onChange={(e) => setNewBlogCategory(e.target.value)}
							className="w-full mb-3 p-2 border rounded"
						/>
						<select value={newBlogStatus} onChange={(e) => setNewBlogStatus(e.target.value)} className="w-full p-2 border rounded mb-3">
							<option value="Published">Published</option>
							<option value="Draft">Draft</option>
							<option value="Archived">Archived</option>
						</select>
						<div className="flex justify-end gap-2">
							<button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowAddModal(false)}>
								Cancel
							</button>
							<button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleAddBlog}>
								Add
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

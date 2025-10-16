import { useState, useEffect } from "react";
import {
	LayoutDashboard,
	Users,
	FileText,
	BookOpen,
	MessageSquare,
	Flag,
	Settings,
	Menu,
	X,
	MoreVertical,
	Search,
	Ban,
	CheckCircle,
	Edit,
	Trash2,
	UserPlus,
	Download,
} from "lucide-react";
import axios from "axios";
import { NavLink } from "react-router-dom";

// Types
interface User {
	id: string;
	name: string;
	email: string;
	role: "Admin" | "Professional" | "guests" | "User" | "Moderator";
	status: "Active" | "Suspended" | "Inactive";
	journalCount: number;
	postCount: number;
	joinDate: string;
	lastActive: string;
}

interface MenuItem {
	id: string;
	icon: any;
	label: string;
}

const defaultMenuItems: MenuItem[] = [
	{ id: "/users", icon: Users, label: "User Management" },
	{ id: "/blogmanagement", icon: FileText, label: "Blog Management" },
	{ id: "/journals", icon: BookOpen, label: "Journal Management" },
	{ id: "/comments", icon: MessageSquare, label: "Comments & Feedback" },
	{ id: "/reports", icon: Flag, label: "Reports" },
	{ id: "/sitesettings", icon: Settings, label: "Site Settings" },
];

export default function UserManagement() {
	// Sidebar state
	const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

	// User management states
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [filterRole, setFilterRole] = useState<string>("all");
	const [filterStatus, setFilterStatus] = useState<string>("all");
	const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
	const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

	// Add user modal states
	const [showAddModal, setShowAddModal] = useState(false);
	const [newUserName, setNewUserName] = useState("");
	const [newUserEmail, setNewUserEmail] = useState("");
	const [newUserRole, setNewUserRole] = useState("User");
	const [newUserStatus, setNewUserStatus] = useState("Active");

	// Fetch users
	const fetchUsers = async (search?: string) => {
		const response = await axios.get("http://localhost:3000/api/usermanagement", {
			params: { search },
		});
		return response.data;
	};

	const deleteUserById = async (id: string) => {
		await axios.delete(`http://localhost:3000/api/users/${id}`);
	};

	const loadUsers = async () => {
		setLoading(true);
		setError(null);
		try {
			const data = await fetchUsers(searchQuery);
			setUsers(data);
		} catch (err) {
			setError("Failed to fetch users.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadUsers();
	}, []);

	useEffect(() => {
		const delayDebounce = setTimeout(() => {
			loadUsers();
		}, 500);
		return () => clearTimeout(delayDebounce);
	}, [searchQuery]);

	const handleDeleteUser = async (id: string) => {
		if (!window.confirm("Are you sure you want to delete this user?")) return;
		try {
			await deleteUserById(id);
			setUsers(users.filter((u) => u.id !== id));
		} catch (err) {
			alert("Failed to delete user.");
		}
	};

	const handleSelectAll = (checked: boolean) => {
		if (checked) {
			setSelectedUsers(new Set(users.map((u) => u.id)));
		} else {
			setSelectedUsers(new Set());
		}
	};

	const handleSelectUser = (userId: string, checked: boolean) => {
		const newSelected = new Set(selectedUsers);
		if (checked) newSelected.add(userId);
		else newSelected.delete(userId);
		setSelectedUsers(newSelected);
	};

	// **Integrated addUser with backend history**
	// **Integrated addUser with backend history**
	const handleAddUser = async () => {
		if (!newUserName || !newUserEmail) {
			return alert("Enter name and email!");
		}

		try {
			const accessToken = localStorage.getItem("accessToken"); // optional, if protected route
			const response = await axios.post(
				"http://localhost:3000/api/addUser", // fixed path according to app.use("/api/addUser", addUserRouter)
				{
					name: newUserName,
					email: newUserEmail,
					role: newUserRole,
					status: newUserStatus,
				},
				{
					headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
				}
			);

			// Add the new user to the existing state
			setUsers([...users, response.data]);

			// Reset form and close modal
			setShowAddModal(false);
			setNewUserName("");
			setNewUserEmail("");
			setNewUserRole("User");
			setNewUserStatus("Active");
		} catch (err: any) {
			alert("Failed to add user: " + (err.response?.data?.message || err.message));
		}
	};

	const handleExport = async () => {
		try {
			const accessToken = localStorage.getItem("accessToken");
			if (!accessToken) return alert("You must be logged in!");
			const res = await fetch("http://localhost:3000/api/export/export", {
				method: "GET",
				headers: { Authorization: `Bearer ${accessToken}` },
			});
			if (res.status !== 200) return alert("Failed to download CSV");
			const blob = await res.blob();
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "users_export.csv";
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
		} catch (err: any) {
			alert("Failed to download CSV: " + err.message);
		}
	};

	const filteredUsers = users.filter((user) => {
		const matchesSearch =
			user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.email.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesRole = filterRole === "all" || user.role === filterRole;
		const matchesStatus = filterStatus === "all" || user.status === filterStatus;
		return matchesSearch && matchesRole && matchesStatus;
	});

	const getStatusColor = (status: string) => {
		switch (status) {
			case "Active":
				return "bg-green-100 text-green-800";
			case "Suspended":
				return "bg-red-100 text-red-800";
			case "Inactive":
				return "bg-gray-100 text-gray-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	const getRoleColor = (role: string) => {
		switch (role) {
			case "Admin":
				return "bg-purple-100 text-purple-800";
			case "Moderator":
				return "bg-blue-100 text-blue-800";
			case "User":
				return "bg-gray-100 text-gray-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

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
										`flex items-center w-full p-3 rounded-lg transition-colors ${isActive ? "bg-blue-600" : "hover:bg-gray-800"}`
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

			{sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

			{/* Main content */}
			<div className="flex-1 flex flex-col overflow-hidden">
				<header className="bg-white shadow-sm relative z-50">
					<div className="flex items-center justify-between p-4">
						<button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
							<Menu size={24} />
						</button>
						<div>
							<h1 className="text-2xl font-bold text-gray-900">User Management</h1>
							<p className="text-sm text-gray-600">Manage and monitor all users in your system.</p>
						</div>
					</div>
				</header>

				<main className="flex-1 overflow-y-auto p-6">
					{/* Stats Cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
						<div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">Total Users</p>
								<p className="text-3xl font-bold text-gray-900">{users.length}</p>
							</div>
							<div className="bg-blue-100 p-3 rounded-full">
								<Users className="text-blue-600" size={24} />
							</div>
						</div>
						<div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">Active</p>
								<p className="text-3xl font-bold text-gray-900">{users.filter((u) => u.status === "Active").length}</p>
							</div>
							<div className="bg-green-100 p-3 rounded-full">
								<CheckCircle className="text-green-600" size={24} />
							</div>
						</div>
						<div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">Suspended</p>
								<p className="text-3xl font-bold text-gray-900">{users.filter((u) => u.status === "Suspended").length}</p>
							</div>
							<div className="bg-red-100 p-3 rounded-full">
								<Ban className="text-red-600" size={24} />
							</div>
						</div>
						<div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">New This Month</p>
								<p className="text-3xl font-bold text-gray-900">0</p>
							</div>
							<div className="bg-purple-100 p-3 rounded-full">
								<UserPlus className="text-purple-600" size={24} />
							</div>
						</div>
					</div>

					{/* Filters and Actions */}
					<div className="bg-white rounded-xl shadow mb-6">
						<div className="p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
							<div className="flex-1 max-w-md relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
								<input
									type="text"
									placeholder="Search users by name or email..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
								/>
							</div>
							<div className="flex items-center gap-2">
								<select
									value={filterRole}
									onChange={(e) => setFilterRole(e.target.value)}
									className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="all">All Roles</option>
									<option value="Admin">Admin</option>
									<option value="Moderator">Moderator</option>
									<option value="User">User</option>
								</select>
								<select
									value={filterStatus}
									onChange={(e) => setFilterStatus(e.target.value)}
									className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="all">All Statuses</option>
									<option value="Active">Active</option>
									<option value="Suspended">Suspended</option>
									<option value="Inactive">Inactive</option>
								</select>
								<button
									onClick={handleExport}
									className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
								>
									<Download size={18} />
									<span>Export</span>
								</button>
								<button
									onClick={() => setShowAddModal(true)}
									className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
								>
									<UserPlus size={18} />
									<span>Add User</span>
								</button>
							</div>
						</div>

						{selectedUsers.size > 0 && (
							<div className="p-4 bg-blue-50 border-b border-blue-200 flex items-center justify-between">
								<span className="text-sm text-blue-900 font-medium">{selectedUsers.size} user(s) selected</span>
								<div className="flex gap-2">
									<button className="px-3 py-1 text-sm bg-white border border-blue-300 text-blue-700 rounded hover:bg-blue-50">
										Change Role
									</button>
									<button className="px-3 py-1 text-sm bg-white border border-red-300 text-red-700 rounded hover:bg-red-50">
										Suspend
									</button>
								</div>
							</div>
						)}
					</div>

					{/* Users Table */}
					<div className="overflow-x-auto bg-white rounded-lg shadow">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3">
										<input
											type="checkbox"
											checked={selectedUsers.size === users.length && users.length > 0}
											onChange={(e) => handleSelectAll(e.target.checked)}
											className="rounded border-gray-300"
										/>
									</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">User</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Role</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Journals</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Posts</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Join Date</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Last Active</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{loading ? (
									<tr>
										<td colSpan={9} className="text-center p-4">
											Loading...
										</td>
									</tr>
								) : error ? (
									<tr>
										<td colSpan={9} className="text-center p-4 text-red-600">
											{error}
										</td>
									</tr>
								) : filteredUsers.length === 0 ? (
									<tr>
										<td colSpan={9} className="text-center p-4">
											No users found.
										</td>
									</tr>
								) : (
									filteredUsers.map((user) => (
										<tr key={user.id} className="hover:bg-gray-50">
											<td className="px-6 py-4">
												<input
													type="checkbox"
													checked={selectedUsers.has(user.id)}
													onChange={(e) => handleSelectUser(user.id, e.target.checked)}
													className="rounded border-gray-300"
												/>
											</td>
											<td className="px-6 py-4">
												<div className="flex items-center">
													<div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold mr-3">
														{user.name.charAt(0).toUpperCase()}
													</div>
													<div>
														<div className="text-sm font-medium text-gray-900">{user.name}</div>
														<div className="text-sm text-gray-500">{user.email}</div>
													</div>
												</div>
											</td>
											<td className="px-6 py-4">
												<span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
													{user.role}
												</span>
											</td>
											<td className="px-6 py-4">
												<span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
													{user.status}
												</span>
											</td>
											<td className="px-6 py-4 text-sm text-gray-900">{user.journalCount}</td>
											<td className="px-6 py-4 text-sm text-gray-900">{user.postCount}</td>
											<td className="px-6 py-4 text-sm text-gray-500">{user.joinDate}</td>
											<td className="px-6 py-4 text-sm text-gray-500">{user.lastActive}</td>
											<td className="px-6 py-4">
												<div className="relative">
													<button
														onClick={() => setShowActionMenu(showActionMenu === user.id ? null : user.id)}
														className="p-1 rounded hover:bg-gray-100"
													>
														<MoreVertical size={18} />
													</button>
													{showActionMenu === user.id && (
														<div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
															<button
																className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
																onClick={() => alert("Edit user " + user.name)}
															>
																<Edit size={16} /> Edit User
															</button>
															<button
																className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600"
																onClick={() => handleDeleteUser(user.id)}
															>
																<Trash2 size={16} /> Delete User
															</button>
														</div>
													)}
												</div>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>

					{/* Add User Modal */}
					{showAddModal && (
						<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
							<div className="bg-white p-6 rounded-lg w-96">
								<h2 className="text-lg font-bold mb-4">Add New User</h2>
								<div className="space-y-4">
									<input
										type="text"
										placeholder="Name"
										value={newUserName}
										onChange={(e) => setNewUserName(e.target.value)}
										className="w-full p-2 border rounded"
									/>
									<input
										type="email"
										placeholder="Email"
										value={newUserEmail}
										onChange={(e) => setNewUserEmail(e.target.value)}
										className="w-full p-2 border rounded"
									/>
									<div className="flex gap-2">
										<select
											value={newUserRole}
											onChange={(e) => setNewUserRole(e.target.value)}
											className="w-1/2 p-2 border rounded"
										>
											<option value="User">User</option>
											<option value="Admin">Admin</option>
											<option value="Moderator">Moderator</option>
										</select>
										<select
											value={newUserStatus}
											onChange={(e) => setNewUserStatus(e.target.value)}
											className="w-1/2 p-2 border rounded"
										>
											<option value="Active">Active</option>
											<option value="Suspended">Suspended</option>
											<option value="Inactive">Inactive</option>
										</select>
									</div>
								</div>
								<div className="flex justify-end gap-2 mt-4">
									<button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowAddModal(false)}>
										Cancel
									</button>
									<button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleAddUser}>
										Add
									</button>
								</div>
							</div>
						</div>
					)}
				</main>
			</div>
		</div>
	);
}

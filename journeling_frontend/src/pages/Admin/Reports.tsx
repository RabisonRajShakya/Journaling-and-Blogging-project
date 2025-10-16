import { useState, useEffect } from "react";
import axios from "axios";
import {
	BarChart3,
	TrendingUp,
	Users,
	FileText,
	Download,
	Calendar,
	Filter,
	Eye,
	MessageSquare,
	Heart,
	Clock,
	X,
	Menu,
	Flag,
	BookOpen,
	Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

// Type definitions
interface UserReport {
	userId: string;
	name: string;
	email: string;
	joinDate: string;
	totalBlogs: number;
	totalJournals: number;
	blogs: BlogEntry[];
	journals: JournalEntry[];
}

interface BlogEntry {
	_id: string;
	title: string;
	userId: { _id: string; name: string };
	createdAt: string;
	views?: number;
	comments?: number;
	likes?: number;
}

interface JournalEntry {
	_id: string;
	title: string;
	professionalId: { _id: string; name: string };
	thoughts: string;
	mood: string;
	content: string;
	createdAt: string;
	updatedAt: string;
	isDeleted: boolean;
	views?: number;
	comments?: number;
	likes?: number;
}

interface StatItem {
	title: string;
	value: number | string;
	icon: any;
	color: string;
	change?: string;
}

interface RecentActivity {
	user: string;
	action: string;
	entry: string;
	time: string;
}

interface TopEntry {
	title: string;
	views: number;
	comments: number;
	likes: number;
	date: string;
}

function Reports() {
	const [selectedPeriod, setSelectedPeriod] = useState<string>("");
	const [stats, setStats] = useState<StatItem[]>([]);
	const [topEntries, setTopEntries] = useState<TopEntry[]>([]);
	const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
	const [error, setError] = useState<string>("");
	const [sidebarOpen, setSidebarOpen] = useState(false);

	useEffect(() => {
		const fetchReports = async () => {
			try {
				const token = localStorage.getItem("accessToken");
				if (!token) {
					setError("Access token not found. Please log in.");
					return;
				}
				const res = await axios.get<{ report: UserReport[] }>("http://localhost:3000/api/report", {
					headers: { Authorization: `Bearer ${token}` },
				});
				const { report } = res.data;

				// Aggregate stats
				const totalBlogs = report.reduce((sum, user) => sum + user.totalBlogs, 0);
				const totalJournals = report.reduce((sum, user) => sum + user.totalJournals, 0);
				const totalUsers = report.length;

				setStats([
					{
						title: "Total Entries",
						value: totalBlogs + totalJournals,
						icon: FileText,
						color: "from-blue-500 to-cyan-500",
					},
					{
						title: "Total Users",
						value: totalUsers,
						icon: Users,
						color: "from-orange-500 to-red-500",
					},
					{
						title: "Total Blogs",
						value: totalBlogs,
						icon: TrendingUp,
						color: "from-green-500 to-emerald-500",
					},
					{
						title: "Total Journals",
						value: totalJournals,
						icon: Eye,
						color: "from-purple-500 to-pink-500",
					},
				]);

				// Merge blogs + journals for top entries
				const allEntries: TopEntry[] = [
					...report.flatMap((user) =>
						user.blogs.map((blog) => ({
							title: blog.title,
							views: blog.views || 0,
							comments: blog.comments || 0,
							likes: blog.likes || 0,
							date: new Date(blog.createdAt).toLocaleDateString(),
						}))
					),
					...report.flatMap((user) =>
						user.journals.map((journal) => ({
							title: journal.title,
							views: journal.views || 0,
							comments: journal.comments || 0,
							likes: journal.likes || 0,
							date: new Date(journal.createdAt).toLocaleDateString(),
						}))
					),
				];

				setTopEntries(allEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5));

				// Recent activity (latest 5)
				const recent: RecentActivity[] = allEntries
					.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
					.slice(0, 5)
					.map((entry) => ({
						user: "User",
						action: "created entry",
						entry: entry.title,
						time: entry.date,
					}));
				setRecentActivity(recent);
			} catch (err: any) {
				if (err.response?.status === 401) {
					setError("Unauthorized. Token may have expired.");
				} else {
					setError("Failed to fetch reports. Please try again.");
				}
				console.error("Error fetching report:", err);
			}
		};
		fetchReports();
	}, []);

	const handleExport = async () => {
		try {
			const accessToken = localStorage.getItem("accessToken");
			if (!accessToken) return alert("You must be logged in!");
			const res = await fetch("http://localhost:3000/api/export/export", {
				method: "GET",
				headers: { Authorization: `Bearer ${accessToken}` },
			});
			if (res.status === 401) return alert("Unauthorized: Please log in again");
			if (res.status === 404) return alert("Export endpoint not found");
			if (!res.ok) return alert(`Failed to download CSV: ${res.status} ${res.statusText}`);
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
			console.error(err);
		}
	};

	if (error) {
		return <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">{error}</div>;
	}

	const defaultMenuItems = [
		{ id: "/users", icon: Users, label: "User Management" },
		{ id: "/blogmanagement", icon: FileText, label: "Blog Management" },
		{ id: "/journals", icon: BookOpen, label: "Journal Management" },
		{ id: "/comments", icon: MessageSquare, label: "Comments & Feedback" },
		{ id: "/reports", icon: Flag, label: "Reports" },
		{ id: "/sitesettings", icon: Settings, label: "Site Settings" },
	];

	return (
		<div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 mt-30">
			{/* Sidebar */}
			<aside
				className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${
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
									to={item.id}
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
							<h1 className="text-2xl font-bold text-gray-900">Reports</h1>
							<p className="text-sm text-gray-600">Track journaling activity and engagement metrics</p>
						</div>
					</div>
				</header>

				<main className="p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex-1 overflow-y-auto">
					{/* Controls */}
					<div className="flex flex-wrap items-center justify-between gap-4 mb-8">
						<div className="flex items-center gap-3">
							<button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm">
								<Calendar className="w-4 h-4" />
								<span className="font-medium">Select Period</span>
							</button>
							<button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm">
								<Filter className="w-4 h-4" />
								<span className="font-medium">Filter</span>
							</button>
						</div>
						<button
							className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all transform hover:scale-105 shadow-md"
							onClick={handleExport}
						>
							<Download className="w-4 h-4" /> Export Report
						</button>
					</div>

					{/* Stats Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
						{stats.map((stat, index) => (
							<div
								key={index}
								className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
							>
								<div className="flex items-start justify-between mb-4">
									<div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
										<stat.icon className="w-6 h-6 text-white" />
									</div>
									{stat.change && (
										<span className="text-sm font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-lg">
											{stat.change}
										</span>
									)}
								</div>
								<h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">{stat.title}</h3>
								<p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
							</div>
						))}
					</div>

					{/* Reports Content */}
					{/* Top Entries */}
					<div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
						<h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Top Performing Entries</h2>
						{topEntries.length === 0 ? (
							<div className="text-center py-12">
								<FileText className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
								<p className="text-gray-500 dark:text-gray-400">No entries data available</p>
							</div>
						) : (
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead>
										<tr className="border-b border-gray-200 dark:border-gray-700">
											<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
												Entry Title
											</th>
											<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Views</th>
											<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Comments</th>
											<th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Likes</th>
											<th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
										</tr>
									</thead>
									<tbody>
										{topEntries.map((entry, index) => (
											<tr
												key={index}
												className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
											>
												<td className="py-4 px-4">
													<div className="flex items-center gap-3">
														<div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
															{index + 1}
														</div>
														<span className="font-medium text-gray-900 dark:text-white">{entry.title}</span>
													</div>
												</td>
												<td className="py-4 px-4 text-center">
													<div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300">
														<Eye className="w-4 h-4 text-gray-400" />
														<span className="font-medium">{entry.views}</span>
													</div>
												</td>
												<td className="py-4 px-4 text-center">
													<div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300">
														<MessageSquare className="w-4 h-4 text-gray-400" />
														<span className="font-medium">{entry.comments}</span>
													</div>
												</td>
												<td className="py-4 px-4 text-center">
													<div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300">
														<Heart className="w-4 h-4 text-gray-400" />
														<span className="font-medium">{entry.likes}</span>
													</div>
												</td>
												<td className="py-4 px-4 text-right text-sm text-gray-600 dark:text-gray-400">{entry.date}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</div>

					{/* Recent Activity */}
					<div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
						<h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
						<div className="space-y-4">
							{recentActivity.length === 0 ? (
								<div className="text-center py-8">
									<Clock className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
									<p className="text-gray-500 dark:text-gray-400 text-sm">No recent activity</p>
								</div>
							) : (
								recentActivity.map((activity, index) => (
									<div
										key={index}
										className="flex items-start gap-3 pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0"
									>
										<div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
											{activity.user[0]}
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm text-gray-900 dark:text-white">
												<span className="font-semibold">{activity.user}</span>{" "}
												<span className="text-gray-600 dark:text-gray-400">{activity.action}</span>
											</p>
											<p className="text-sm text-gray-600 dark:text-gray-400 truncate">{activity.entry}</p>
											<p className="text-xs text-gray-500 dark:text-gray-500 mt-1 flex items-center gap-1">
												<Clock className="w-3 h-3" /> {activity.time}
											</p>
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

export default Reports;

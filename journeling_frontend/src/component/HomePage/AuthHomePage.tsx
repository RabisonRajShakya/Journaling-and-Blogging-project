import { useState, useEffect } from "react";
import { BookOpen, PenTool, TrendingUp, Calendar, Clock, Heart, MessageCircle, Share2, Plus, Search, Filter } from "lucide-react";
import ProfessionalSidebar from "../Professional Dashboard/ProfessionalSidebar";
import axios from "axios";


// TypeScript interfaces for state
interface Stat {
	label: string;
	value: string | number;
	icon: any;
	color: string;
}

interface QuickAction {
	label: string;
	icon: any;
	color: string;
}

interface RecentEntry {
	id: string;
	title: string;
	excerpt: string;
	date: string;
	type: string;
	mood?: string;
	likes: number;
	comments: number;
	views?: number;
}

function AuthHomePage() {
	const [activeTab, setActiveTab] = useState<string>("recent");
	const [recentEntries, setRecentEntries] = useState<RecentEntry[]>([]);
	const [stats, setStats] = useState<Stat[]>([]);
	const [quickActions, setQuickActions] = useState<QuickAction[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		const fetchDashboard = async () => {
			try {
				const userId = localStorage.getItem("userId");
				let token = localStorage.getItem("accessToken");

				if (!userId || !token || token === "null") {
					console.warn("User not logged in or token missing");
					setLoading(false);
					return;
				}

				// Remove accidental quotes if token was stored as string with quotes
				token = token.replace(/^"|"$/g, "");

				const res = await axios.get(`http://localhost:3000/api/userDashboard/${userId}`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});

				const { stats: dashboardStats, recentEntries, quickActions } = res.data;

				setStats([
					{ label: "Total Entries", value: dashboardStats.totalEntries, icon: BookOpen, color: "blue" },
					{ label: "Published Blogs", value: dashboardStats.publishedBlogs, icon: PenTool, color: "purple" },
					{ label: "Writing Streak", value: dashboardStats.writingStreak + " days", icon: TrendingUp, color: "green" },
					{ label: "Total Words", value: (dashboardStats.totalWords / 1000).toFixed(1) + "k", icon: Calendar, color: "orange" },
				]);

				setQuickActions(
					quickActions.map((action: any) => {
						let color = "blue";
						let icon = BookOpen;
						if (action.type === "blog") {
							color = "purple";
							icon = PenTool;
						}
						if (action.type === "calendar") {
							color = "green";
							icon = Calendar;
						}
						if (action.type === "analytics") {
							color = "orange";
							icon = TrendingUp;
						}
						return { label: action.label, icon, color };
					})
				);

				setRecentEntries(
					recentEntries.map((entry: any) => ({
						id: entry._id,
						title: entry.title,
						excerpt: entry.excerpt,
						date: new Date(entry.createdAt).toLocaleDateString(),
						type: entry.type,
						mood: entry.mood || "",
						likes: entry.likes,
						comments: entry.comments,
						views: entry.views,
					}))
				);

				setLoading(false);
			} catch (error: any) {
				console.error("Failed to fetch dashboard:", error);
				setLoading(false);

				if (error.response && error.response.status === 401) {
					alert("Session expired. Please log in again.");
					localStorage.removeItem("accessToken");
					localStorage.removeItem("userId");
					window.location.href = "/login";
				}
			}
		};

		fetchDashboard();
	}, []);

	if (loading) {
		return <div className="min-h-screen flex items-center justify-center text-gray-500 text-xl">Loading Dashboard...</div>;
	}

	return (
		<div className="flex mt-30">
			<ProfessionalSidebar />

			<div className="flex-1 min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
				{/* Header */}
				<header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
					<div className="max-w-7xl mx-auto px-6 py-4">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-3">
								<div
									className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center"
								>
									<BookOpen className="w-6 h-6 text-white" />
								</div>
								<div>
									<h1 className="text-xl font-bold text-gray-900">User Dashboard</h1>
									<p className="text-xs text-gray-500">Welcome To User Dashboard!</p>
								</div>
							</div>

							<div className="flex items-center gap-3">
								<button className="p-2 hover:bg-gray-100 rounded-lg transition">
									<Search className="w-5 h-5 text-gray-600" />
								</button>
								<button className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2">
									<Plus className="w-4 h-4" />
									New Entry
								</button>
							</div>
						</div>
					</div>
				</header>

				<div className="max-w-7xl mx-auto px-6 py-8">
					{/* Stats Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
						{stats.map((stat, idx) => (
							<div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
								<div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mb-4`}>
									<stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
								</div>
								<p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
								<p className="text-sm text-gray-600">{stat.label}</p>
							</div>
						))}
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						<div className="lg:col-span-2 space-y-6">
							{/* Quick Actions */}
							<div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
								<h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
								<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
									{quickActions.map((action, idx) => (
										<button
											key={idx}
											className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition group"
										>
											<div
												className={`w-12 h-12 bg-${action.color}-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition`}
											>
												<action.icon className={`w-6 h-6 text-${action.color}-600`} />
											</div>
											<span className="text-sm font-medium text-gray-700">{action.label}</span>
										</button>
									))}
								</div>
							</div>

							{/* Recent Entries */}
							<div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
								<div className="p-6 border-b border-gray-100">
									<div className="flex items-center justify-between mb-4">
										<h2 className="text-lg font-bold text-gray-900">Recent Entries</h2>
										<button className="p-2 hover:bg-gray-100 rounded-lg transition">
											<Filter className="w-5 h-5 text-gray-600" />
										</button>
									</div>

									<div className="flex gap-2">
										{["recent", "journals", "blogs"].map((tab) => (
											<button
												key={tab}
												onClick={() => setActiveTab(tab)}
												className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
													activeTab === tab ? "bg-indigo-100 text-indigo-700" : "text-gray-600 hover:bg-gray-100"
												}`}
											>
												{tab.charAt(0).toUpperCase() + tab.slice(1)}
											</button>
										))}
									</div>
								</div>

								<div className="divide-y divide-gray-100">
									{recentEntries.map((entry) => (
										<div key={entry.id} className="p-6 hover:bg-gray-50 transition cursor-pointer">
											<div className="flex items-start justify-between mb-3">
												<div className="flex items-center gap-3">
													<span className="text-2xl">{entry.mood || "📝"}</span>
													<div>
														<h3 className="font-bold text-gray-900 mb-1">{entry.title}</h3>
														<div className="flex items-center gap-2 text-xs text-gray-500">
															<Clock className="w-3 h-3" />
															<span>{entry.date}</span>
															<span
																className={`px-2 py-0.5 rounded-full ${
																	entry.type === "journal"
																		? "bg-blue-100 text-blue-700"
																		: "bg-purple-100 text-purple-700"
																}`}
															>
																{entry.type}
															</span>
														</div>
													</div>
												</div>
											</div>

											<p className="text-gray-600 text-sm mb-4 line-clamp-2">{entry.excerpt}</p>

											<div className="flex items-center gap-4 text-sm text-gray-500">
												<button className="flex items-center gap-1 hover:text-red-500 transition">
													<Heart className="w-4 h-4" />
													<span>{entry.likes}</span>
												</button>
												<button className="flex items-center gap-1 hover:text-blue-500 transition">
													<MessageCircle className="w-4 h-4" />
													<span>{entry.comments}</span>
												</button>
												{entry.views && (
													<span className="flex items-center gap-1">
														<span>{entry.views} views</span>
													</span>
												)}
												<button className="ml-auto flex items-center gap-1 hover:text-indigo-500 transition">
													<Share2 className="w-4 h-4" />
												</button>
											</div>
										</div>
									))}
								</div>

								<div className="p-4 border-t border-gray-100 text-center">
									<button className="text-indigo-600 font-medium text-sm hover:text-indigo-700 transition">
										View All Entries →
									</button>
								</div>
							</div>
						</div>

						<div className="space-y-6">{/* Sidebar components remain unchanged */}</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AuthHomePage;

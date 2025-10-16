import { BookOpen, PenSquare, User, Settings, FileText, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function ProfessionalSidebar() {
	const [isOpen, setIsOpen] = useState(true);
	const navigate = useNavigate();

	const menuItems = [
		{ id: "/journals", icon: BookOpen, label: "My Journals", color: "text-blue-500", path: "/journals" },
		{ id: "/blogs", icon: FileText, label: "My Blogs", color: "text-purple-500", path: "/blogs" },
		{ id: "/write", icon: PenSquare, label: "Write Page", color: "text-green-500", path: "/write" },
		{ id: "/viewprofile", icon: User, label: "Profile Page", color: "text-orange-500", path: "/viewprofile" },
		{ id: "/settings", icon: Settings, label: "Settings", color: "text-gray-500", path: "/settings" },
	];

	return (
		<aside
			className={`${
				isOpen ? "w-64" : "w-20"
			} bg-white shadow-lg transition-all duration-300 ease-in-out flex flex-col min-h-screen sticky top-0`}
		>
			{/* Header */}
			<div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 flex-shrink-0">
				{isOpen && (
				 <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent cursor-pointer" onClick={() => navigate("/")}>Dashboard</h1>
				)}
				<button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
					{isOpen ? <X size={20} /> : <Menu size={20} />}
				</button>
			</div>

			{/* Navigation */}
			<nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
				{menuItems.map((item) => {
					const Icon = item.icon;
					return (
						<NavLink
							key={item.id}
							to={item.path}
							className={({ isActive }) =>
								`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
									isActive ? "bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500" : "hover:bg-gray-50"
								}`
							}
						>
							{({ isActive }) => (
								<>
									<Icon size={22} className={`${isActive ? item.color : "text-gray-400"} transition-colors flex-shrink-0`} />
									{isOpen && (
										<span className={`text-sm font-medium ${isActive ? "text-gray-900" : "text-gray-600"}`}>{item.label}</span>
									)}
								</>
							)}
						</NavLink>
					);
				})}
			</nav>

			{/* User Profile Footer */}
			<div className="p-4 border-t border-gray-200 flex-shrink-0">
				<div className={`flex items-center ${isOpen ? "gap-3" : "justify-center"}`}>
					<div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
						JD
					</div>
					{isOpen && (
						<div className="flex-1 min-w-0">
							<p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
							<p className="text-xs text-gray-500 truncate">john@example.com</p>
						</div>
					)}
				</div>
			</div>
		</aside>
	);
}

export default ProfessionalSidebar;

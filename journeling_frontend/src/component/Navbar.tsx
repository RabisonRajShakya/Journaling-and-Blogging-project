import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import "boxicons/css/boxicons.min.css";
import { ThoughtContext } from "../Context/ThoughtContext";
import { useTheme } from "../Context/ThemeContext"; // <-- useTheme imported

function Navbar() {
	const { isAuth, setAuthState, role } = useContext<IAuthContext>(AuthContext);
	const { selectedCategory, setSelectedCategory } = useContext(ThoughtContext);
	const navigate = useNavigate();
	const [isOpen, setIsOpen] = useState(false);
	const { darkMode: isDarkMode, toggleTheme } = useTheme(); // <-- use global darkMode

	const logoutHandler = () => {
		localStorage.removeItem("accessToken");
		window.location.reload();
	};

	const handleDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const value = e.target.value as "positive" | "negative" | "neutral";
		setSelectedCategory(value);
		navigate("/journel"); // navigate to journel page when category is changed
	};

	return (
		<nav className={`fixed top-0 left-0 right-0 w-[100%] shadow-lg z-50 mx-auto ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
			<div className="flex items-center justify-between px-6">
				{/* Logo */}
				<span className={`logo text-2xl font-bold flex items-center gap-2 ${isDarkMode ? "text-white" : "text-black"}`}>
					<i className="bx bx-book-open"></i>
					<span>Journaling</span>
				</span>

				{/* Desktop Menu */}
				<div className="hidden md:flex space-x-6 text-1xl font-medium items-center">
					<NavLink
						to="/"
						className={({ isActive }) =>
							isActive
								? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
								: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
						}
					>
						<i className="bx bx-home"></i>
						<span>Home</span>
					</NavLink>

					<NavLink
						to="/about"
						className={({ isActive }) =>
							isActive
								? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
								: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
						}
					>
						<i className="bx bx-info-circle"></i>
						<span>About Us</span>
					</NavLink>

					{isAuth ? (
						<>
							<NavLink
								to="/profile"
								className={({ isActive }) =>
									isActive
										? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
										: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
								}
							>
								<i className="bx bx-user"></i>
								<span>Profile</span>
							</NavLink>

							<NavLink
								to="/blog"
								className={({ isActive }) =>
									isActive
										? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
										: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
								}
							>
								<i className="bx bx-user"></i>
								<span>Blog</span>
							</NavLink>

							<NavLink
								to="/contact"
								className={({ isActive }) =>
									isActive
										? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
										: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
								}
							>
								<i className="bx bx-phone"></i>
								<span>Contact</span>
							</NavLink>

							{/* Journel dropdown for professionals */}
							{isAuth && role === "professional" && (
								<select
									value={selectedCategory}
									onChange={handleDropdownChange}
									className={`rounded-md font-medium cursor-pointer ${isDarkMode ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-gray-200 text-black hover:bg-gray-300"
										}`}
								>
									<option value="positive">Positive Thoughts</option>
									<option value="negative">Negative Thoughts</option>
									<option value="neutral">Neutral Thoughts</option>
								</select>
							)}

							{/* View Journals link for professionals or admins */}
							{isAuth && (role === "professional" || role === "admin") && (
								<NavLink
									to="/viewjournel"
									className={({ isActive }) =>
										isActive
											? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
											: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
									}
								>
									<i className="bx bx-book"></i>
									<span>View Journals</span>
								</NavLink>
							)}

							<button
								onClick={logoutHandler}
								className="bg-red-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-600 transition-colors duration-200 shadow-md"
							>
								<i className="bx bx-log-out"></i>
								<span>Logout</span>
							</button>
						</>
					) : (
						<>
							<NavLink
								to="/login"
								className={({ isActive }) =>
									isActive
										? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
										: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
								}
							>
								<i className="bx bx-log-in"></i>
								<span>Login</span>
							</NavLink>

							<NavLink
								to="/signup"
								className={({ isActive }) =>
									isActive
										? `${isDarkMode ? "text-yellow-400" : "text-black"} font-semibold hover:text-gray-500 transition-colors duration-200`
										: `${isDarkMode ? "text-gray-300" : "text-black"} hover:text-gray-500 transition-colors duration-200`
								}
							>
								<i className="bx bx-user-plus"></i>
								<span>Sign Up</span>
							</NavLink>
						</>
					)}
				</div>

				{/* Search bar and theme toggle (desktop only) */}
				<div className="hidden md:flex items-center gap-4">
					{/* Theme Toggle */}
					<button
						onClick={toggleTheme}
						className={`p-2 rounded-full transition-colors duration-200 ${isDarkMode ? "bg-gray-700 text-yellow-400 hover:bg-gray-600" : "bg-gray-200 text-black hover:bg-gray-300"
							}`}
					>
						<i className={isDarkMode ? "bx bx-sun" : "bx bx-moon"}></i>
					</button>

					{/* Centered Search Bar */}
					<form className="flex justify-center">
						<input
							type="text"
							id="search"
							placeholder="Search..."
							className={`w-60 px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none font-medium transition-colors duration-200 ${isDarkMode
									? "bg-gray-700 text-white border-gray-600 focus:ring-yellow-400 placeholder-gray-400"
									: "bg-white text-gray-900 border-gray-200 focus:ring-gray-400 placeholder-gray-500"
								}`}
						/>
					</form>
				</div>

				{/* Hamburger for mobile */}
				<button className={`md:hidden text-3xl ${isDarkMode ? "text-white" : "text-black"}`} onClick={() => setIsOpen(!isOpen)}>
					<i className={isOpen ? "bx bx-x" : "bx bx-menu"}></i>
				</button>
			</div>

			{/* Mobile Menu */}
			{isOpen && (
				<div className={`md:hidden px-6 pb-4 space-y-4 font-medium ${isDarkMode ? "bg-gray-700 text-white" : "bg-white text-black"}`}>
					<NavLink to="/" onClick={() => setIsOpen(false)} className="block">
						<i className="bx bx-home"></i>
						<span>Home</span>
					</NavLink>
					<NavLink to="/about" onClick={() => setIsOpen(false)} className="block">
						<i className="bx bx-info-circle"></i>
						<span>About Us</span>
					</NavLink>
					{isAuth ? (
						<>
							<NavLink to="/profile" onClick={() => setIsOpen(false)} className="block">
								<i className="bx bx-user"></i>
								<span>Profile</span>
							</NavLink>
							<NavLink to="/blog" onClick={() => setIsOpen(false)} className="block">
								<i className="bx bx-user"></i>
								<span>Blog</span>
							</NavLink>
							<NavLink to="/contact" onClick={() => setIsOpen(false)} className="block">
								<i className="bx bx-phone"></i>
								<span>Contact</span>
							</NavLink>
							{isAuth && role === "professional" && (
								<select
									value={selectedCategory}
									onChange={handleDropdownChange}
									className={`border rounded-md p-1 block w-full ${isDarkMode ? "bg-gray-600 border-gray-500 text-white" : "bg-white border-gray-200 text-black"
										}`}
								>
									<option value="positive">Positive Thoughts</option>
									<option value="negative">Negative Thoughts</option>
									<option value="neutral">Neutral Thoughts</option>
								</select>
							)}
							{isAuth && (role === "professional" || role === "admin") && (
								<NavLink to="/viewjournel" onClick={() => setIsOpen(false)} className="block">
									<i className="bx bx-book"></i>
									<span>View Journals</span>
								</NavLink>
							)}
							<button
								onClick={logoutHandler}
								className="bg-red-500 px-4 py-2 rounded-md w-full text-center block hover:bg-red-600 transition-colors duration-200"
							>
								<i className="bx bx-log-out"></i>
								<span>Logout</span>
							</button>
						</>
					) : (
						<>
							<NavLink to="/login" onClick={() => setIsOpen(false)} className="block">
								<i className="bx bx-log-in"></i>
								<span>Login</span>
							</NavLink>
							<NavLink to="/signup" onClick={() => setIsOpen(false)} className="block">
								<i className="bx bx-user-plus"></i>
								<span>Sign Up</span>
							</NavLink>
						</>
					)}

					{/* Theme Toggle Mobile */}
					<button
						onClick={toggleTheme}
						className={`w-full p-2 rounded-md transition-colors duration-200 flex items-center gap-2 ${isDarkMode ? "bg-gray-600 text-yellow-400 hover:bg-gray-500" : "bg-gray-200 text-black hover:bg-gray-300"
							}`}
					>
						<i className={isDarkMode ? "bx bx-sun" : "bx bx-moon"}></i>
						{isDarkMode ? "Light Mode" : "Dark Mode"}
					</button>

					{/* Search bar mobile */}
					<form className="flex justify-center">
						<input
							type="text"
							placeholder="Search..."
							className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none font-medium transition-colors duration-200 ${isDarkMode
									? "bg-gray-600 text-white border-gray-500 focus:ring-gray-400 placeholder-gray-300"
									: "bg-white text-gray-900 border-gray-200 focus:ring-gray-400 placeholder-gray-500"
								}`}
						/>
					</form>
				</div>
			)}
		</nav>
	);
}

export default Navbar;

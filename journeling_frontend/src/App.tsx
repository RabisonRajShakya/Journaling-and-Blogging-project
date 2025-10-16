import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import ContactPage from "./pages/ContactPage";
import JournelPage from "./pages/JournelPage";
import ProfilePage from "./pages/ProfilePage";
import Navbar from "./component/Navbar";
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import Footer from "./component/Footer";
import ViewJournalPage from "./pages/ViewJournalPage";
import BlogPage from "./pages/BlogPage";
import UserManagement from "./pages/Admin/UserManagement";
import AdminHomePage from "./pages/Admin/AdminHomePage";
import { jwtDecode } from "jwt-decode";
import BlogManagement from "./pages/Admin/BlogManagement";
import JournalManagement from "./pages/Admin/JournalManagement";
import CommentsFeedback from "./pages/Admin/CommentsFeebacks";
import Reports from "./pages/Admin/Reports";
// import { Settings } from "lucide-react";
import SiteSettings from "./pages/Admin/SiteSettings";
// import ProfessionalSidebar from "./component/Professional Dashboard/ProfessionalSidebar";
import AuthHomePage from "./component/HomePage/AuthHomePage";
import MyJournals from "./pages/Professional Dashoard/MyJournals";
import MyBlogs from "./pages/Professional Dashoard/MyBlogs";
import WritePage from "./pages/Professional Dashoard/WritePage";
import Settings from "./pages/Professional Dashoard/Settings";
import ViewProfilePage from "./pages/Professional Dashoard/ViewProfilePage";

// import ProfessionalSidebar from "./component/Professional Dashboard/ProfessionalSidebar";

export interface IAuthState {
	isAuth: boolean;
	role: "admin" | "professional" | "guest";
}

export interface IAuthContext extends IAuthState {
	setAuthState: React.Dispatch<React.SetStateAction<IAuthState>>;
}

export interface JWTDecode {
	role: "admin" | "professional";
	id: string;
}

export const AuthContext = createContext<IAuthContext>({
	isAuth: false,
	role: "guest",
	setAuthState: () => {},
});

function App() {
	const [authState, setAuthState] = useState<IAuthState>({
		isAuth: false,
		role: "guest",
	});
	const [isLoading, setIsLoading] = useState<boolean>(true);

	console.log("state => ", authState);

	useEffect(() => {
		const accessToken = localStorage.getItem("accessToken");
		if (!accessToken) {
			setIsLoading(false);
			return;
		}
		async function fetchData() {
			try {
				await axios.get("http://localhost:3000/api/verify/me", {
					headers: {
						Authorization: `Bearer ${accessToken}`,
					},
				});

				const { role }: JWTDecode = jwtDecode(accessToken as string);

				setAuthState((prev) => ({
					...prev,
					isAuth: true,
					role: role,
				}));
			} catch (error) {
				localStorage.clear();
			} finally {
				setIsLoading(false);
			}
		}
		fetchData();
	}, []);

	if (isLoading) return <p>Loading...</p>;

	return (
		<AuthContext.Provider
			value={{
				isAuth: authState.isAuth,
				role: authState.role,
				setAuthState: setAuthState,
			}}
		>
			<Navbar />
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/about" element={<AboutUsPage />} />

				{/* Guest routes */}
				{!authState.isAuth && (
					<>
						<Route path="/login" element={<LoginPage />} />
						<Route path="/signup" element={<SignUpPage />} />

					</>
				)}

				{/* Authenticated routes */}
				{authState.isAuth && (
					<>
						
						<Route path="/profile" element={<ProfilePage />} />
						<Route path="/profile/me" element={<ProfilePage />} />
						<Route path="/profile/:userId" element={<ProfilePage />} />
						<Route path="/journel" element={<JournelPage />} />
						<Route path="/blog" element={<BlogPage />} />
						<Route path="/viewjournel" element={<ViewJournalPage />} />
						<Route path="/contact" element={<ContactPage />} />
					</>
				)}

				{/* Admin routes */}
				{authState.role === "admin" && (
					<>
						<Route path="/admin" element={<AdminHomePage />} />
						<Route path="/admin/edit/:userId" element={<ProfilePage isAdmin={true} />} />
						<Route path="/users" element={<UserManagement />} />
						<Route path="/blogmanagement" element={<BlogManagement />} />
						<Route path="/journals" element={<JournalManagement />} />
						{/* <Route path="/comments/:blogId" element={<CommentsFeedback />} /> */}
						<Route path="/comments" element={<CommentsFeedback />} />
						<Route path="/reports" element={<Reports />} />
						<Route path="/sitesettings" element={<SiteSettings/>} />
					</>
				)}
				{/* professional/user routes */}
				{authState.role === "professional" && (
					<>
						{/* <Route path="/professional" element={<ProfessionalHomePage />} /> */}
						<Route path="/" element={<AuthHomePage />} />
						<Route path="/journals" element={<MyJournals />} />
						<Route path="/blogs" element={<MyBlogs />} />
						<Route path="/write" element={<WritePage />} />
						<Route path="/viewprofile" element={<ViewProfilePage />} />
						<Route path="/settings" element={<Settings />} />
					
						
					</>
				)}
			</Routes>
			<Footer />
		</AuthContext.Provider>
	);
}

export default App;

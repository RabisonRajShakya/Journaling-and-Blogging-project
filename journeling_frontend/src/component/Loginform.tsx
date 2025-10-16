import axios from "axios";
import { useContext, useState } from "react";
import { AuthContext, type IAuthContext } from "../App";
import Journeling from "../assets/Image/journeling.png";
import { NavLink } from "react-router-dom";

function LoginForm() {
	const [password, setPassword] = useState("");
	const [email, setEmail] = useState("");
	const { isAuth, setAuthState } = useContext<IAuthContext>(AuthContext);

	const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value);
	};
	const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const finalData = {
			email,
			password,
		};

		axios
			.post("http://localhost:3000/users/login", finalData)
			.then((response) => {
				const token = response.data.accessToken;
				localStorage.setItem("accessToken", token);
				window.location.href = "/";
			})
			.catch((error) => {
				console.log("error => ", error);
				const errors = error?.response?.data?.message || "An error occurred";
				alert(errors);
			});
	};

	return (
		<div className="min-h-screen  relative overflow-hidden">
			{/* Animated Background Elements */}
			{/* <div className="absolute inset-0 overflow-hidden">
				<div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
				<div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
				<div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
			</div> */}

			<div className="relative flex min-h-screen mt-14">
				{/* Left Image Section - Enhanced */}
				<div className="w-1/2 flex items-center justify-center p-8 relative">
					{/* Background Card */}
					<div className="absolute inset-8 bg-white bg-opacity-20 backdrop-blur-sm rounded-3xl border border-white border-opacity-30"></div>
					
					{/* Main Content */}
					<div className="relative z-10 text-center max-w-lg">
						{/* Welcome Section */}
						<div className="mb-8">
							<h2 className="text-3xl font-bold text-gray-900 mb-4">
								Welcome to our{' '}
								<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
									Journeling Website
								</span>
							</h2>
							<p className="text-lg text-gray-600 leading-relaxed">
								Continue your journey of self-reflection and mindful growth. 
								Your thoughts and experiences are waiting for you.
							</p>
						</div>

						{/* Enhanced Image Container */}
						<div className="relative group">
							<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
							<img
								src={Journeling}
								alt="Login illustration"
								className="relative w-full object-cover max-w-sm rounded-2xl shadow-2xl mx-auto transform group-hover:scale-105 transition-all duration-300 border border-white border-opacity-50"
							/>
							{/* Floating Elements */}
							<div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-60 animate-bounce"></div>
							<div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full opacity-70 animate-pulse"></div>
						</div>

						{/* Feature Highlights */}
						<div className="mt-8 grid grid-cols-1 gap-4">
							<div className="flex items-center gap-3 justify-center">
								<div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
									<svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
									</svg>
								</div>
								<span className="text-gray-700 font-medium">Secure & Private</span>
							</div>
							<div className="flex items-center gap-3 justify-center">
								<div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
									<svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
									</svg>
								</div>
								<span className="text-gray-700 font-medium">AI-Powered Insights</span>
							</div>
							<div className="flex items-center gap-3 justify-center">
								<div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
									<svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
									</svg>
								</div>
								<span className="text-gray-700 font-medium">Track Your Growth</span>
							</div>
						</div>
					</div>
				</div>

				{/* Right Login Form Section - Enhanced */}
				<div className="w-1/2 flex items-center justify-center p-10 relative">
					{/* Form Container */}
					<div className="w-full max-w-md relative">
						{/* Background Card */}
						<div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white border-opacity-50"></div>
						
						{/* Form Content */}
						<div className="relative z-10 p-8">
							{/* Header */}
							<div className="text-center mb-8">
								<div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
									<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
									</svg>
								</div>
								<h1 className="text-3xl font-bold mb-2 text-gray-800">
									Welcome to Your Personal Journal
								</h1>
								<p className="text-gray-600">Sign in to continue your journey</p>
							</div>

							{/* Form */}
							<form onSubmit={handleSubmit} className="space-y-6">
								{/* Email Field */}
								<div>
									<label
										htmlFor="email"
										className="block text-sm font-semibold text-gray-700 mb-2"
									>
										Email Address
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
											<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
											</svg>
										</div>
										<input
											type="email"
											name="search_email"
											placeholder="Enter your email"
											value={email}
											onChange={handleEmailChange}
											className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white bg-opacity-90 backdrop-blur-sm"
										/>
									</div>
								</div>

								{/* Password Field */}
								<div>
									<label
										htmlFor="password"
										className="block text-sm font-semibold text-gray-700 mb-2"
									>
										Password
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
											<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
											</svg>
										</div>
										<input
											type="password"
											name="search_password"
											placeholder="Enter your password"
											value={password}
											onChange={handlePasswordChange}
											className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white bg-opacity-90 backdrop-blur-sm"
										/>
									</div>
								</div>

								{/* Additional Options */}
								<div className="flex items-center justify-start text-sm">
									<label className="flex items-center">
										<input type="checkbox" className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" />
										<span className="ml-2 text-gray-600">Remember me</span>
									</label>
								</div>

								{/* Submit Button */}
								<button
									type="submit"
									className="group relative w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
								>
									<span className="relative flex items-center justify-center gap-2">
										<svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
										</svg>
										Sign In
									</span>
									
									{/* Shine Effect */}
									<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700 rounded-xl"></div>
								</button>

								{/* Divider */}
								<div className="relative my-6">
									<div className="absolute inset-0 flex items-center">
										<div className="w-full border-t border-gray-300"></div>
									</div>
									<div className="relative flex justify-center text-sm">
										<span className="px-2 bg-white text-gray-500">Or continue with</span>
									</div>
								</div>

								{/* Social Login Options */}
								<div className="grid grid-cols-2 gap-3">
									<button
										type="button"
										className="flex justify-center items-center px-4 py-3 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-500 bg-white hover:bg-gray-50 transition-colors duration-200"
									>
										<svg className="w-5 h-5" viewBox="0 0 24 24">
											<path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
											<path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
											<path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
											<path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
										</svg>
									</button>
									<button
										type="button"
										className="flex justify-center items-center px-4 py-3 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-500 bg-white hover:bg-gray-50 transition-colors duration-200"
									>
										<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
											<path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
										</svg>
									</button>
								</div>

								{/* Sign Up Link */}
								<p className="text-center text-sm text-gray-600 mt-6">
									Don't have an account?{' '}
									<NavLink to="/signup" className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200">
										Sign up here
									</NavLink>
								</p>
							</form>
						</div>
					</div>
				</div>
			</div>

			<style jsx>{`
				.animation-delay-2000 {
					animation-delay: 2s;
				}
				.animation-delay-4000 {
					animation-delay: 4s;
				}
			`}</style>
		</div>
	);
}

export default LoginForm;
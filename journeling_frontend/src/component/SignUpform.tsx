import axios from "axios";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Journeling from "../assets/Image/journeling.png";

function SignUpForm() {
	const [formState, setFormState] = useState({
		name: "",
		email: "",
		password: "",
	});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		axios
			.post("http://localhost:3000/users/create", formState)
			.then(() => {
				alert("User registered successfully!");
				window.location.href = "/login";
			})
			.catch((error) => {
				const errors = error?.response?.data?.message || "An error occurred";
				alert(errors);
			});
	};
	
	return (
		<div className="min-h-screen  relative overflow-hidden mt-14">
			{/* Animated Background Elements */}
			{/* <div className="absolute inset-0 overflow-hidden">
				<div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
				<div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
				<div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
			</div> */}

			<div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 max-w-6xl mx-auto min-h-screen">
				{/* Image Section - Enhanced */}
				<div className="flex justify-center items-center">
					<div className="relative">
						{/* Background Card */}
						<div className="absolute inset-0 bg-white bg-opacity-20 backdrop-blur-sm rounded-3xl border border-white border-opacity-30 transform scale-105"></div>
						
						{/* Content */}
						<div className="relative z-10 text-center">
							{/* Welcome Message */}
							<div className="mb-8">
								<h2 className="text-3xl font-bold text-gray-900 mb-4">
									Join{' '}
									<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
										Journeling
									</span>
								</h2>
								<p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto">
									Start your journey of self-discovery and mindful growth. 
									Create your account and begin transforming your thoughts into insights.
								</p>
							</div>

							{/* Enhanced Image Container */}
							<div className="relative group mb-8">
								<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
								<img
									src={Journeling}
									alt="Signup Illustration"
									className="relative rounded-2xl shadow-2xl object-cover w-full max-w-sm mx-auto transform group-hover:scale-105 transition-all duration-300 border border-white border-opacity-50"
								/>
								{/* Floating Elements */}
								<div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-60 animate-bounce"></div>
								<div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full opacity-70 animate-pulse"></div>
							</div>

							{/* Benefits */}
							<div className="grid grid-cols-1 gap-3 max-w-sm mx-auto">
								<div className="flex items-center gap-3 bg-white bg-opacity-60 backdrop-blur-sm rounded-xl p-3 border border-white border-opacity-80">
									<div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<span className="text-gray-700 font-medium text-sm">Free forever, no credit card required</span>
								</div>
								<div className="flex items-center gap-3 bg-white bg-opacity-60 backdrop-blur-sm rounded-xl p-3 border border-white border-opacity-80">
									<div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
										</svg>
									</div>
									<span className="text-gray-700 font-medium text-sm">Your data is encrypted and secure</span>
								</div>
								<div className="flex items-center gap-3 bg-white bg-opacity-60 backdrop-blur-sm rounded-xl p-3 border border-white border-opacity-80">
									<div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
										</svg>
									</div>
									<span className="text-gray-700 font-medium text-sm">Get started in less than 2 minutes</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Form Section - Enhanced */}
				<div className="flex justify-center items-center">
					<div className="w-full max-w-md relative">
						{/* Background Card */}
						<div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white border-opacity-50"></div>
						
						{/* Form Content */}
						<div className="relative z-10 bg-white p-8 rounded-3xl shadow-2xl w-full border border-gray-100">
							{/* Header */}
							<div className="text-center mb-8">
								<div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
									<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
									</svg>
								</div>
								<h1 className="text-3xl font-bold text-gray-800 mb-2">
									Create Account
								</h1>
								<p className="text-gray-600">Sign up to start your journey</p>
							</div>

							<form onSubmit={handleSubmit} className="space-y-5">
								{/* Name Field */}
								<div>
									<label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
										Full Name
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
											<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
											</svg>
										</div>
										<input
											type="text"
											name="name"
											placeholder="Enter your name"
											value={formState.name}
											onChange={handleInputChange}
											className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
										/>
									</div>
								</div>

								{/* Email Field */}
								<div>
									<label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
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
											name="email"
											placeholder="Enter your email"
											value={formState.email}
											onChange={handleInputChange}
											className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
										/>
									</div>
								</div>

								{/* Password Field */}
								<div>
									<label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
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
											name="password"
											placeholder="Enter your password"
											value={formState.password}
											onChange={handleInputChange}
											className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
										/>
									</div>
									<p className="text-xs text-gray-500 mt-2">Must be at least 8 characters long</p>
								</div>

								{/* Terms & Conditions */}
								<div className="flex items-start">
									<input
										type="checkbox"
										id="terms"
										className="mt-1 rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
									/>
									<label htmlFor="terms" className="ml-2 text-sm text-gray-600">
										I agree to the{' '}
										<a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Terms of Service</a>
										{' '}and{' '}
										<a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Privacy Policy</a>
									</label>
								</div>

								{/* Submit Button */}
								<button
									type="submit"
									className="group relative w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
								>
									<span className="relative flex items-center justify-center gap-2">
										<svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
										</svg>
										Create Account
									</span>
									
									{/* Shine Effect */}
									<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700 rounded-xl"></div>
								</button>

								{/* Divider */}
								<div className="relative flex py-2 items-center">
									<div className="flex-grow border-t border-gray-300"></div>
									<span className="flex-shrink mx-4 text-gray-400 text-sm">Or continue with</span>
									<div className="flex-grow border-t border-gray-300"></div>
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
											<path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.748.099.120.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.781-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-12.014C24.007 5.367 18.641.001 12.017.001z"/>
										</svg>
									</button>
								</div>

								{/* Login Link */}
								<p className="text-center text-sm text-gray-600 mt-6">
									Already have an account?{' '}
									<NavLink to="/login" className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200">
										Sign in here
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

export default SignUpForm;
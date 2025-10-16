import { useContext, useState, useEffect } from "react";
import axios from "axios";
import { ThoughtContext } from "../Context/ThoughtContext";
import "boxicons/css/boxicons.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function JournelPage() {
	const { selectedCategory } = useContext(ThoughtContext);
	const [positive, setPositive] = useState("");
	const [negative, setNegative] = useState("");
	const [neutral, setNeutral] = useState("");
	const [notifications, setNotifications] = useState<string[]>([]); // ✅ new
	const [showNotifications, setShowNotifications] = useState(false); // ✅ toggle state

	const token = localStorage.getItem("accessToken");

	// Restore from localStorage
	useEffect(() => {
		const savedPositive = localStorage.getItem("positiveThought");
		const savedNegative = localStorage.getItem("negativeThought");
		const savedNeutral = localStorage.getItem("neutralThought");

		if (savedPositive) setPositive(savedPositive);
		if (savedNegative) setNegative(savedNegative);
		if (savedNeutral) setNeutral(savedNeutral);
	}, []);

	// Persist to localStorage
	useEffect(() => {
		localStorage.setItem("positiveThought", positive);
	}, [positive]);
	useEffect(() => {
		localStorage.setItem("negativeThought", negative);
	}, [negative]);
	useEffect(() => {
		localStorage.setItem("neutralThought", neutral);
	}, [neutral]);

	const handleSave = async (thoughts: "positive" | "negative" | "neutral", content: string) => {
		if (!content.trim()) {
			toast.error("Please write something before saving!");
			setNotifications((prev) => [...prev, "❌ Empty content cannot be saved"]);
			return;
		}

		try {
			await axios.post(
				"http://localhost:3000/api/journeling/create",
				{
					title: `${thoughts} entry`,
					thoughts,
					mood: "calm",
					content,
				},
				{ headers: { Authorization: `Bearer ${token}` } }
			);

			toast.success(`${thoughts} journal saved successfully! ✨`);
			setNotifications((prev) => [...prev, `✅ ${thoughts} journal saved successfully`]); // ✅ push new
		} catch (error: any) {
			console.error(error);
			const msg = error?.response?.data?.message || "Failed to save journal ❌";
			toast.error(msg);
			setNotifications((prev) => [...prev, `❌ ${msg}`]); // ✅ push new
		}
	};

	const getDate = () => {
		const today = new Date();
		return today.toLocaleDateString("en-GB", {
			weekday: "long",
			day: "numeric",
			month: "short",
			year: "numeric",
		});
	};

	// Get category configuration
	const getCategoryConfig = (category: string) => {
		switch (category) {
			case "positive":
				return {
					gradient: "from-emerald-500 to-green-600",
					bgGradient: "from-emerald-50 to-green-50",
					textColor: "text-emerald-700",
					buttonGradient: "from-emerald-600 to-green-700",
					borderColor: "border-emerald-200",
					icon: "🌟",
					title: "Positive Thoughts",
					description: "Capture your joyful moments, achievements, and gratitude. Let positivity flow through your words.",
					placeholder: "What made you smile today? Share your positive thoughts and grateful moments..."
				};
			case "negative":
				return {
					gradient: "from-rose-500 to-red-600",
					bgGradient: "from-rose-50 to-red-50",
					textColor: "text-rose-700",
					buttonGradient: "from-rose-600 to-red-700",
					borderColor: "border-rose-200",
					icon: "🌧️",
					title: "Processing Challenges",
					description: "It's okay to feel down sometimes. Express your concerns and work through difficult emotions.",
					placeholder: "What's weighing on your mind? Share your thoughts to help process these feelings..."
				};
			case "neutral":
				return {
					gradient: "from-amber-500 to-yellow-600",
					bgGradient: "from-amber-50 to-yellow-50",
					textColor: "text-amber-700",
					buttonGradient: "from-amber-600 to-yellow-700",
					borderColor: "border-amber-200",
					icon: "⚖️",
					title: "Balanced Reflections",
					description: "Share your observations, daily experiences, and honest reflections without judgment.",
					placeholder: "What's on your mind today? Share your honest thoughts and daily observations..."
				};
			default:
				return null;
		}
	};

	const config = selectedCategory ? getCategoryConfig(selectedCategory) : null;
	const currentValue = selectedCategory === "positive" ? positive : selectedCategory === "negative" ? negative : neutral;
	const setValue = selectedCategory === "positive" ? setPositive : selectedCategory === "negative" ? setNegative : setNeutral;

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
			{/* Hero Section */}
			<div className="relative bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
				<div className="absolute inset-0 bg-black opacity-20"></div>
				<div className="absolute inset-0">
					<div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
					<div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
					<div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
				</div>
				
				<div className="relative px-6 py-16 max-w-4xl mx-auto text-center">
					<div className="mb-6">
						<div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl mb-4 border border-white border-opacity-20">
							<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
							</svg>
						</div>
					</div>
					
					<h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
						Welcome to Your{' '}
						<span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-300 bg-clip-text text-transparent">
							Journal Space
						</span>
					</h1>
					
					<p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto mb-8">
						Your personal sanctuary for thoughts, emotions, and reflections. 
						Express yourself freely and embark on a journey of self-discovery.
					</p>

					{/* Current Date Display */}
					<div className="inline-flex items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-3 border border-white border-opacity-20">
						<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
						</svg>
						<span className="text-white font-medium">{getDate()}</span>
					</div>
				</div>
			</div>

			{/* Main Content */}
			<div className="JournelPage px-6 py-16 relative">
				<div className="max-w-4xl mx-auto">
					{selectedCategory && config ? (
						<div className="space-y-8">
							{/* Category Header */}
							<div className="text-center mb-12">
								<div className="inline-flex items-center gap-3 mb-4">
									<div className="text-4xl">{config.icon}</div>
									<h2 className="text-3xl font-bold text-gray-900">{config.title}</h2>
								</div>
								<p className="text-lg text-gray-600 max-w-2xl mx-auto">
									{config.description}
								</p>
							</div>

							{/* Main Journal Card */}
							<div className={`bg-gradient-to-br ${config.bgGradient} rounded-3xl shadow-2xl border ${config.borderColor} overflow-hidden`}>
								{/* Card Header */}
								<div className={`bg-gradient-to-r ${config.gradient} px-8 py-6`}>
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-3">
											<div className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
												<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
												</svg>
											</div>
											<div>
												<h3 className="text-xl font-bold text-white">Express Yourself</h3>
												<p className="text-white text-opacity-90 text-sm">Let your thoughts flow freely</p>
											</div>
										</div>
										<div className="text-white text-opacity-90 text-sm font-medium">
											Draft Mode
										</div>
									</div>
								</div>

								{/* Card Content */}
								<div className="p-8">
									{/* Writing Area */}
									<div className="mb-6">
										<label className={`block text-sm font-semibold ${config.textColor} mb-3`}>
											Your Thoughts
										</label>
										<div className="relative">
											<textarea
												className="w-full h-48 p-6 rounded-2xl border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 resize-none text-gray-700 text-lg leading-relaxed placeholder-gray-400 shadow-inner"
												placeholder={config.placeholder}
												value={currentValue}
												onChange={(e) => setValue(e.target.value)}
											/>
											{/* Character Count */}
											<div className="absolute bottom-4 right-6 text-sm text-gray-400">
												{currentValue.length} characters
											</div>
										</div>
									</div>

									{/* Footer */}
									<div className="flex flex-col sm:flex-row justify-between items-center gap-4">
										<div className="flex items-center gap-3">
											<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
											</svg>
											<p className="text-gray-500 text-sm font-medium">{getDate()}</p>
										</div>
										<button
											onClick={() => handleSave(selectedCategory as any, currentValue)}
											className={`bg-gradient-to-r ${config.buttonGradient} hover:shadow-lg text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl flex items-center gap-2`}
										>
											<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v1m1 0h4m-4 0a1 1 0 01-1-1V6a1 1 0 011-1h4a1 1 0 011 1v1a1 1 0 01-1 1m-4 0v2" />
											</svg>
											Save Journal Entry
										</button>
									</div>
								</div>
							</div>

							{/* Tips Section */}
							<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
								<div className="flex items-start gap-4">
									<div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
										<svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
										</svg>
									</div>
									<div>
										<h4 className="font-semibold text-gray-900 mb-2">Writing Tips</h4>
										<ul className="space-y-1 text-sm text-gray-600">
											<li>• Be honest and authentic with your thoughts</li>
											<li>• Don't worry about grammar or structure</li>
											<li>• Take your time to explore your emotions</li>
											<li>• Click save when you're ready to preserve your entry</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					) : (
						/* No Category Selected */
						<div className="text-center py-16">
							<div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
								<svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
								</svg>
							</div>
							<h2 className="text-2xl font-bold text-gray-900 mb-4">Choose Your Journal Category</h2>
							<p className="text-gray-600 max-w-md mx-auto mb-8">
								Select a category from the navigation to start writing your thoughts and reflections.
							</p>
							<div className="flex flex-wrap justify-center gap-4">
								<div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full">
									<span>🌟</span>
									<span>Positive Thoughts</span>
								</div>
								<div className="flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full">
									<span>🌧️</span>
									<span>Processing Challenges</span>
								</div>
								<div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full">
									<span>⚖️</span>
									<span>Balanced Reflections</span>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Enhanced Notification Bell */}
				<div className="fixed bottom-8 right-8 z-50">
					<div className="relative">
						<button
							onClick={() => setShowNotifications((prev) => !prev)}
							className="group relative w-14 h-14 bg-white hover:bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 flex items-center justify-center transition-all duration-300 transform hover:scale-105"
						>
							<i className="bx bxs-bell text-2xl text-gray-700 group-hover:text-indigo-600 transition-colors duration-300"></i>
							{notifications.length > 0 && (
								<span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg animate-pulse">
									{notifications.length}
								</span>
							)}
						</button>
						
						{/* Enhanced Notification Dropdown */}
						{showNotifications && (
							<div className="absolute bottom-16 right-0 w-80 bg-white shadow-2xl rounded-2xl border border-gray-200 overflow-hidden z-50 animate-in slide-in-from-bottom-2 duration-300">
								{/* Header */}
								<div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3">
									<div className="flex items-center justify-between">
										<h3 className="text-white font-semibold">Notifications</h3>
										<span className="bg-white bg-opacity-20 text-white text-xs px-2 py-1 rounded-full">
											{notifications.length}
										</span>
									</div>
								</div>
								
								{/* Notifications List */}
								<div className="max-h-64 overflow-y-auto">
									{notifications.length > 0 ? (
										notifications.map((note, index) => (
											<div key={index} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
												<div className="flex items-start gap-3">
													<div className={`w-2 h-2 rounded-full mt-2 ${note.includes('✅') ? 'bg-green-500' : 'bg-red-500'}`}></div>
													<p className="text-sm text-gray-700 leading-relaxed">{note}</p>
												</div>
											</div>
										))
									) : (
										<div className="p-6 text-center">
											<svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5V17zM4 3h16v14H4V3z" />
											</svg>
											<p className="text-gray-500 text-sm">No notifications yet</p>
										</div>
									)}
								</div>
								
								{/* Footer */}
								{notifications.length > 0 && (
									<div className="p-3 bg-gray-50 border-t border-gray-100">
										<button 
											onClick={() => setNotifications([])}
											className="w-full text-center text-sm text-gray-600 hover:text-gray-800 font-medium"
										>
											Clear All
										</button>
									</div>
								)}
							</div>
						)}
					</div>
				</div>

				{/* Enhanced Toast Container */}
				<ToastContainer 
					position="top-right" 
					autoClose={3000} 
					hideProgressBar={false}
					newestOnTop={false}
					closeOnClick
					rtl={false}
					pauseOnFocusLoss
					draggable
					pauseOnHover
					theme="light"
					toastStyle={{
						borderRadius: '12px',
						boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
					}}
				/>
			</div>

			<style jsx>{`
				.animation-delay-2000 {
					animation-delay: 2s;
				}
				.animation-delay-4000 {
					animation-delay: 4s;
				}
				@keyframes slide-in-from-bottom-2 {
					0% {
						transform: translateY(8px);
						opacity: 0;
					}
					100% {
						transform: translateY(0);
						opacity: 1;
					}
				}
				.animate-in {
					animation-fill-mode: both;
				}
				.slide-in-from-bottom-2 {
					animation-name: slide-in-from-bottom-2;
				}
			`}</style>
		</div>
	);
}

export default JournelPage;
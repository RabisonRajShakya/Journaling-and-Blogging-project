// src/context/ThemeContext.tsx
import { createContext, useState, useEffect, ReactNode, useContext } from "react";

interface ThemeContextType {
	darkMode: boolean;
	toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
	darkMode: false,
	toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
	children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
	const [darkMode, setDarkMode] = useState(false);

	// Load saved theme from localStorage
	useEffect(() => {
		const savedTheme = localStorage.getItem("theme");
		if (savedTheme === "dark") setDarkMode(true);
	}, []);

	// Apply/remove dark class on <html> & persist in localStorage
	useEffect(() => {
		const html = document.documentElement;
		if (darkMode) {
			html.classList.add("dark");
			localStorage.setItem("theme", "dark");
		} else {
			html.classList.remove("dark");
			localStorage.setItem("theme", "light");
		}
	}, [darkMode]);

	const toggleTheme = () => setDarkMode((prev) => !prev);

	return <ThemeContext.Provider value={{ darkMode, toggleTheme }}>{children}</ThemeContext.Provider>;
};

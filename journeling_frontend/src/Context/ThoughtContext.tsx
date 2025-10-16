import { createContext, useState, ReactNode } from "react";

interface IThoughtContext {
  selectedCategory: "positive" | "negative" | "neutral";
  setSelectedCategory: (category: "positive" | "negative" | "neutral") => void;
}

export const ThoughtContext = createContext<IThoughtContext>({
  selectedCategory: "positive",
  setSelectedCategory: () => {
    // default empty function to avoid undefined issues
  },
});

export const ThoughtProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCategory, setSelectedCategory] = useState<"positive" | "negative" | "neutral">("positive");

  return (
    <ThoughtContext.Provider value={{ selectedCategory, setSelectedCategory }}>
      {children}
    </ThoughtContext.Provider>
  );
};

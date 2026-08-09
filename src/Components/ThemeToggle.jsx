import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../lib/utils";

function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const shouldUseDark = storedTheme ? storedTheme === "dark" : true;

    setIsDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);

    if (!storedTheme) {
      localStorage.setItem("theme", "dark");
    }
  }, []);

  function toggleTheme() {
    const nextIsDarkMode = !isDarkMode;

    setIsDarkMode(nextIsDarkMode);
    document.documentElement.classList.toggle("dark", nextIsDarkMode);
    localStorage.setItem("theme", nextIsDarkMode ? "dark" : "light");
  }

  return (
    <button
      className={cn(
        "fixed  top-5 right-5 z-50  p-2 rounded-full transition-colors duration-300 ",
        "focus:outline-hidden  "
      )}
      onClick={toggleTheme}
    >
      {isDarkMode ? (
        <Sun className=" h-6 w-6 text-yellow-300" />
      ) : (
        <Moon className="h-6 w-6 text-blue-900" />
      )}
    </button>
  );
}

export default ThemeToggle;

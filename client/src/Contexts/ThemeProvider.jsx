import { createContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    const [dark, setDark] = useState(JSON.parse(localStorage.getItem("mode")) || false);

    useEffect(() => {
        localStorage.setItem("mode", JSON.stringify(dark));
        document.documentElement.classList.toggle("dark", Boolean(dark));
    }, [dark]);

    return (
        <ThemeContext.Provider value={{ dark, setDark }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
export { ThemeProvider };
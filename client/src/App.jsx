import { useContext } from "react"
import "./App.css"
import { Route, Routes } from "react-router"
import Home from "./Pages/Home"
import Signup from "./Pages/Signup"
import Signin from "./Pages/Signin"
import GroupDetails from "./Pages/GroupDetails"
import ThemeContext from "./Contexts/ThemeProvider"

function App() {
    const { dark } = useContext(ThemeContext)

    return (
        <div className={dark ? "min-h-screen bg-zinc-950 text-zinc-100 transition-colors duration-200" : "min-h-screen bg-stone-50 text-stone-900 transition-colors duration-200"}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/groupdetails/:id" element={<GroupDetails />} />
            </Routes>
        </div>
    )
}

export default App
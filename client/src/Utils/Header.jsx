import { useContext } from "react"
import ThemeContext from "../Contexts/ThemeProvider"
import AuthContext from "../Contexts/AuthProvider"
import { useNavigate } from "react-router"

const Header = () => {
    const {curr,setCurr,logged,setLogged} = useContext(AuthContext)
    const {dark,setDark} = useContext(ThemeContext)
    const navigate = useNavigate("/")

    return(
        <>
        <div className={`w-full h-20 px-10 max-[769px]:px-5 max-[376px]:px-3 border-b flex flex-row items-center justify-between transition-colors duration-200 ${dark ? "bg-[#111827] border-[#1f2937] text-[#f9fafb]" : "bg-white border-[#e5e7eb] text-[#111827] shadow-2xs"}`}>
            <div className="flex flex-row items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-sm ${dark ? "bg-emerald-500 text-[#090d16]" : "bg-emerald-600 text-white"}`}>
                    FA
                </div>
                <h1 className="text-2xl max-[376px]:text-lg font-extrabold tracking-tight">FarmAura</h1>
            </div>

            <div className="flex flex-row items-center gap-3 max-[376px]:gap-2">
                {logged ? <div className={`flex flex-row items-center gap-3 max-[376px]:gap-2 px-3.5 py-1.5 rounded-xl border ${dark ? "bg-[#192234] border-[#293548]" : "bg-[#f9fafb] border-[#e5e7eb]"}`}>
                    <p className="text-sm max-[376px]:text-xs font-semibold">Welcome <span className={dark ? "text-emerald-400" : "text-emerald-600"}>{curr.user}</span></p>
                    <button className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${dark ? "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25" : "bg-rose-50 text-rose-600 hover:bg-rose-100"}`} onClick={()=>{
                        setCurr(false)
                        setLogged(false)
                        localStorage.setItem("curr",JSON.stringify(false))
                        navigate("/")
                    }}>Logout</button>
                </div> : ""}

                <button className={`px-4 py-2 max-[376px]:px-2.5 max-[376px]:py-1.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-colors ${dark ? "bg-[#192234] border-[#293548] text-[#f3f4f6] hover:bg-[#222e46]" : "bg-[#f3f4f6] border-[#d1d5db] text-[#1f2937] hover:bg-[#e5e7eb]"}`} onClick={()=>setDark(!dark)}>
                    {dark ? "Dark Mode" : "Light Mode"}
                </button>
            </div>
        </div>
        </>
    )
}

export default Header
import { useContext, useState } from "react"
import AuthContext from "../Contexts/AuthProvider"
import { Link } from "react-router"
import Header from "../Utils/Header"
import CreateGroup from "../Utils/CreateGroup"
import ThemeContext from "../Contexts/ThemeProvider"

const Home = () => {
    const {curr,logged,setLogged,setCurr} = useContext(AuthContext)
    const {dark} = useContext(ThemeContext)
    const [newgroup,setNewgroup] = useState(false)
    if (!logged && curr!=false){
        return(<p className={`min-h-screen flex items-center justify-center text-lg font-semibold ${dark ? "bg-[#0b0f17] text-[#e5e7eb]" : "bg-[#f4f6f8] text-[#374151]"}`}>Loading...</p>)
    }

    return (
        <>
        <div className={`w-full min-h-screen flex flex-col items-center transition-colors duration-200 ${dark ? "bg-[#0b0f17] text-[#f3f4f6]" : "bg-[#f4f6f8] text-[#111827]"}`}>
            <Header />

            <div className="w-9/10 max-[769px]:w-94/100 flex flex-col gap-7 mt-10 max-[376px]:mt-6 pb-14">
                {curr ?
                <>
                    <div className={`flex flex-row max-[376px]:flex-col max-[376px]:items-start max-[376px]:gap-4 items-center justify-between pb-5 border-b ${dark ? "border-[#1f2937]" : "border-[#e5e7eb]"}`}>
                        <div>
                            <h2 className="text-2xl max-[376px]:text-xl font-extrabold tracking-tight">Your groups:</h2>
                            <p className={`text-sm mt-1 ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>Select a group to view levels, students, and monthly sums</p>
                        </div>
                        {curr?.groups.length!==0 && (
                            <button className={`px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer shadow-2xs transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`} onClick={()=>{setNewgroup(true)}}>
                                + Create new group
                            </button>
                        )}
                    </div>

                    {curr?.groups.length===0 ?
                    <div className={`w-full py-16 px-6 rounded-2xl border border-dashed flex flex-col items-center text-center gap-4 ${dark ? "bg-[#111827] border-[#283548]" : "bg-white border-[#d1d5db] shadow-2xs"}`}>
                        <p className="text-lg font-bold">You have no active groups</p>
                        <p className={`text-sm max-w-md ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>Create your first group to start tracking student activity and level scores.</p>
                        <button className={`mt-2 px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`} onClick={()=>{setNewgroup(true)}}>
                            Create group
                        </button>
                    </div> :
                    <div className="grid grid-cols-4 gap-5 max-[1024px]:grid-cols-3 max-[769px]:grid-cols-2 max-[376px]:grid-cols-1 max-[376px]:gap-3.5">
                        {curr.groups.map(group=>{
                            return(
                                <div key={group.id} className={`p-6 rounded-2xl border flex flex-col justify-between gap-5 transition-all duration-150 ${dark ? "bg-[#111827] border-[#1f2937] hover:border-emerald-500/70 hover:bg-[#151e30]" : "bg-white border-[#e5e7eb] shadow-2xs hover:border-emerald-500 hover:shadow-md"}`}>
                                    <Link to={`/groupdetails/${group.id}`} className="text-lg font-bold flex flex-row items-center justify-between gap-2 group">
                                        <span className="truncate">{group.group}</span>
                                        <span className={`text-base transition-transform duration-150 ${dark ? "text-emerald-400" : "text-emerald-600"}`}>⟶</span>
                                    </Link>
                                    <p className={`text-xs font-medium ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>Open group workspace</p>
                                </div>
                            )
                        })}
                    </div> }
                </> :
                <div className={`mx-auto mt-10 w-120 max-[769px]:w-90/100 max-[376px]:w-full p-9 max-[376px]:p-6 rounded-2xl border flex flex-col items-center text-center gap-5 ${dark ? "bg-[#111827] border-[#1f2937]" : "bg-white border-[#e5e7eb] shadow-2xs"}`}>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${dark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-700"}`}>FarmAura</span>
                    <h2 className="text-2xl font-extrabold tracking-tight">Welcome to FarmAura</h2>
                    <p className={`text-sm ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>Sign in to your account or register a new one to manage your groups.</p>
                    <div className="flex flex-row gap-3 mt-2 w-full justify-center">
                        <Link to="/signin" className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>Signin</Link>
                        <Link to="/signup" className={`px-6 py-2.5 rounded-xl text-sm font-bold border transition-colors ${dark ? "bg-[#192234] border-[#293548] text-[#f3f4f6] hover:bg-[#222e46]" : "bg-[#f9fafb] border-[#d1d5db] text-[#1f2937] hover:bg-[#f3f4f6]"}`}>Signup</Link>
                    </div>
                </div>
                }
            </div>

            {!newgroup ? "" :
            <>
                <CreateGroup setNewgroup={setNewgroup} curr={curr} setCurr={setCurr} />
            </>
            }
        </div>
        </>
    )
}

export default Home
import { Link, useNavigate, useParams } from "react-router"
import Header from "../Utils/Header"
import { useContext, useEffect, useState } from "react"
import AuthContext from "../Contexts/AuthProvider"
import GroupContext from "../Contexts/GroupProvider"
import axios from "axios"
import NewTable from "../Utils/NewTable"
import EditStudents from "../Utils/EditStudents"
import UpdateTable from "../Utils/UpdateTable"
import MonthSum from "../Utils/MonthSum"
import ThemeContext from "../Contexts/ThemeProvider"

const GroupDetails = () => {

    const {id} = useParams()
    const navigate = useNavigate()
    const {dark} = useContext(ThemeContext)
    const {curr,setCurr,CheckCurr} = useContext(AuthContext)
    const {group,setGroup,getGroup} = useContext(GroupContext)
    const [newtable,setNewtable] = useState(false)
    const [deletegroup,setDeletegroup] = useState(false)
    const [uptable,setUptable] = useState(false)
    const [editStudents,setEditstudents] = useState(false)
    const [sum,setSum] = useState(false)

    useEffect(()=>{
        getGroup(id)
    },[])

    if (!group){
        return(<p className={`min-h-screen flex items-center justify-center text-lg font-semibold ${dark ? "bg-[#0b0f17] text-[#e5e7eb]" : "bg-[#f4f6f8] text-[#374151]"}`}>Loading...</p>)
    }

    async function delGroup() {
        const request = (await axios.patch("http://127.0.0.1:3000/delete-group",{id:id,curr:JSON.parse(localStorage.getItem("curr"))})).data
        if (request.result){
            CheckCurr(curr.id).then(data=>{
                setCurr({id:curr.id,user:data.username,groups:data.groups})})
            navigate("/")
        }
    }

    return (
        <>
        <div className={`w-full min-h-screen flex flex-col items-center pb-14 transition-colors duration-200 ${dark ? "bg-[#0b0f17] text-[#f3f4f6]" : "bg-[#f4f6f8] text-[#111827]"}`}>
            <Header />
            <div className="w-7/10 max-[769px]:w-92/100 mt-7">
                <Link to="/" className={`text-sm font-semibold ${dark ? "text-[#9ca3af] hover:text-white" : "text-[#4b5563] hover:text-[#111827]"}`}>← Home Page</Link>
            </div>
            <div className="w-full flex flex-col items-center gap-6 mt-4">
                <div className={`w-7/10 max-[769px]:w-92/100 p-7 max-[376px]:p-5 rounded-2xl border flex flex-row justify-between items-center max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-5 ${dark ? "bg-[#111827] border-[#1f2937]" : "bg-white border-[#e5e7eb] shadow-2xs"}`}>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl max-[376px]:text-xl font-extrabold tracking-tight">Group: {group.name}</h2>
                        <div className="flex flex-row flex-wrap gap-2.5 mt-1">
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold ${dark ? "bg-[#192234] text-[#d1d5db]" : "bg-[#f3f4f6] text-[#374151]"}`}>total students: {group.people.length}</span>
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold ${dark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-700"}`}>speed: {group.speed}</span>
                        </div>
                    </div>
                    <div className="flex flex-row flex-wrap gap-2 max-[640px]:w-full">
                        <button className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-colors ${dark ? "bg-[#192234] border-[#293548] text-[#f3f4f6] hover:bg-[#222e46]" : "bg-[#f9fafb] border-[#d1d5db] text-[#1f2937] hover:bg-[#f3f4f6]"}`} onClick={()=>{setEditstudents(true)}}>Edit students</button>
                        <button className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30" : "bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"}`} onClick={()=>{setSum(true)}}>This month sum</button>
                        <button className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25" : "bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"}`} onClick={()=>{setDeletegroup(true)}}>Delete Group</button>
                    </div>
                </div>

                <div className={`w-7/10 max-[769px]:w-92/100 p-7 max-[376px]:p-5 rounded-2xl border flex flex-col items-start gap-4 ${dark ? "bg-[#111827] border-[#1f2937]" : "bg-white border-[#e5e7eb] shadow-2xs"}`}>
                    <div className="w-full flex flex-row max-[376px]:flex-col max-[376px]:items-start max-[376px]:gap-3 items-center justify-between">
                        <p className="text-lg font-bold">Tables & Levels</p>
                        <button className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`} onClick={()=>{setNewtable(true)}}>+ Create new table</button>
                    </div>
                    <p className={`text-xs font-bold uppercase tracking-wider mt-1 ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>Old tables:</p>
                    <div className="flex flex-row flex-wrap gap-2.5">
                        {group.tables.length!==0 ? group.tables.map(table=>{
                            return(
                                <button key={table.level} className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer border transition-colors ${dark ? "bg-[#192234] border-[#293548] text-[#f3f4f6] hover:border-emerald-400 hover:text-emerald-300" : "bg-[#f9fafb] border-[#d1d5db] text-[#1f2937] hover:border-emerald-600 hover:text-emerald-700"}`} onClick={()=>{setUptable(table.level)}}>Level {table.level}</button>
                            )
                        }) : <p className={`text-sm ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>No tables, create first one</p>}
                    </div>
                </div>
            </div>

            {deletegroup ?
            <>
            <div className="fixed inset-0 w-full min-h-screen overflow-y-auto backdrop-blur-xs bg-black/50 flex flex-col items-center justify-center z-1000 p-4">
                <div className={`border w-96 max-[376px]:w-94/100 p-6 rounded-2xl flex flex-col gap-5 shadow-2xl ${dark ? "bg-[#111827] text-[#f3f4f6] border-[#293548]" : "bg-white text-[#111827] border-[#e5e7eb]"}`}>
                    <h3 className="text-lg font-extrabold">Delete {group.name}?</h3>
                    <p className={`text-sm ${dark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>This group and its data will be removed.</p>
                    <div className="flex flex-row justify-end gap-3 mt-1">
                        <button className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer border ${dark ? "bg-[#192234] border-[#293548] hover:bg-[#222e46]" : "bg-[#f3f4f6] border-[#d1d5db] hover:bg-[#e5e7eb]"}`} onClick={()=>{setDeletegroup(false)}}>Cancel</button>
                        <button className="px-4 py-2 rounded-xl text-sm font-bold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer" onClick={()=>{delGroup(id)}}>Delete group</button>
                    </div>
                </div>
            </div>
            </>
            : ""}
            {!newtable ? "" :
            <>
            <NewTable setNewtable={setNewtable} setGroup={setGroup} group={group} />
            </>
            }
            {!editStudents ? "" :
            <>
            <EditStudents setEditstudents={setEditstudents} group={group} setGroup={setGroup} />
            </>
            }
            {!uptable ? "" :
            <>
            <UpdateTable group={group} setGroup={setGroup} level={uptable} setUptable={setUptable} />
            </>
            }
            {!sum ? "" :
            <>
            <MonthSum group={group} setSum={setSum} />
            </>
            }
        </div>
        </>
    )
}

export default GroupDetails
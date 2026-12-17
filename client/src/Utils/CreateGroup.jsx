import axios from "axios"
import { useState,useContext } from "react"
import ThemeContext from "../Contexts/ThemeProvider"

const CreateGroup = ({setNewgroup,curr,setCurr}) => {

    const {dark} = useContext(ThemeContext)
    const [students,setStudents] = useState([])
    const [sp,setSp] = useState(false)
    const [pl,setPl] = useState(false)

    async function submitGroup(e){
        e.preventDefault()
        const info = {curr:curr.id,name:e.target.name.value,speed:e.target.speed.value,people:students}
        let sendreq = true
        if (e.target.speed.value===0 || e.target.speed.value>4){
            sendreq = false
            setSp(true)
            setTimeout(()=>{
                setSp(false)
            },5000)
        }
        if (students.length === 0){
            sendreq = false
            setPl(true)
            setTimeout(()=>{
                setPl(false)
            },5000)
        }
        if (sendreq){
            const request = (await axios.post("http://127.0.0.1:3000/create-group",info)).data
            if (request.result){
                setCurr({...curr,groups:request.curr})
                setStudents([])
                e.target.reset()
                setNewgroup(false)
            }
        }
    }

    function addStudent(e){
        e.preventDefault()
        setStudents([...students,e.target.student.value])
        e.target.reset()
    }

    function delStudent(ind){
        const students2 = [...students]
        students2.splice(ind,1)
        setStudents(students2)
    }

    return(
        <>
            <div className="fixed inset-0 w-full min-h-screen overflow-y-auto backdrop-blur-xs bg-black/50 flex flex-col items-center justify-center z-1000 p-4">
                <div className={`relative border w-8/10 max-w-2xl max-[769px]:w-95/100 max-h-[88vh] overflow-y-auto p-7 max-[376px]:p-5 rounded-2xl flex flex-col gap-6 shadow-2xl ${dark ? "bg-[#111827] text-[#f3f4f6] border-[#293548]" : "bg-white text-[#111827] border-[#e5e7eb]"}`}>
                    <h2 className="text-xl font-extrabold pr-8">Create group</h2>

                    <form className="flex flex-col gap-4" onSubmit={submitGroup}>
                        <div className="grid grid-cols-2 max-[376px]:grid-cols-1 gap-3.5">
                            <input type="text" name="name" id="name" required placeholder="Enter group name..." className={`h-11 px-4 rounded-xl border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                            <input type="number" name="speed" id="speed" required placeholder="Enter group speed..." className={`h-11 px-4 rounded-xl border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                        </div>
                        {sp ? <p className={`text-xs font-semibold ${dark ? "text-rose-400" : "text-rose-600"}`}>Enter valid speed count</p> : ""}
                        {pl ? <p className={`text-xs font-semibold ${dark ? "text-rose-400" : "text-rose-600"}`}>Students amount cant be 0, add students</p> : ""}
                        <button className={`h-11 px-6 rounded-xl text-sm font-bold cursor-pointer self-end max-[376px]:w-full transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>Submit</button>
                    </form>

                    <div className={`pt-5 border-t flex flex-col gap-3 ${dark ? "border-[#1f2937]" : "border-[#e5e7eb]"}`}>
                        <form onSubmit={addStudent} className="flex flex-row max-[376px]:flex-col gap-3">
                            <input type="text" name="student" id="student" required placeholder="Enter student's fullname" className={`flex-1 h-11 px-4 rounded-xl border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                            <button className={`h-11 px-4 rounded-xl text-sm font-bold cursor-pointer border ${dark ? "bg-[#192234] border-[#293548] hover:bg-[#222e46]" : "bg-[#f3f4f6] border-[#d1d5db] hover:bg-[#e5e7eb]"}`}>Add Student</button>
                        </form>

                        <div className="flex flex-col gap-2 mt-1">
                            {students.map((stud,ind)=>{
                                return(
                                    <div key={ind} className={`flex flex-row items-center justify-between px-4 py-2.5 rounded-xl border text-sm ${dark ? "bg-[#192234]/80 border-[#243044]" : "bg-[#f9fafb] border-[#e5e7eb]"}`}>
                                        <p className="font-semibold">{stud}</p>
                                        <button type="button" className={`text-xs font-bold cursor-pointer ${dark ? "text-rose-400 hover:text-rose-300" : "text-rose-600 hover:text-rose-700"}`} onClick={()=>delStudent(ind)}>Delete</button>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <button onClick={()=>{
                        setStudents([])
                        setNewgroup(false)
                    }} className={`absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center font-bold cursor-pointer transition-colors ${dark ? "bg-[#192234] text-[#d1d5db] hover:bg-[#222e46] hover:text-white" : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb] hover:text-[#111827]"}`}>X</button>
                </div>
            </div>
        </>
    )
}

export default CreateGroup
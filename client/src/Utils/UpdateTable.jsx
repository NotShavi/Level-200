import axios from "axios"
import { useState,useContext } from "react"
import ThemeContext from "../Contexts/ThemeProvider"

const UpdateTable = ({group,level,setGroup,setUptable})=>{

    const [exists,setExists] = useState(false)
    const {dark} = useContext(ThemeContext)

    const table = group.tables.find(tb=>tb.level===level)

    async function changeTable(e){
        e.preventDefault()
        const formData = new FormData(e.target)
        const attendences = formData.getAll("attendence")
        const cameras = formData.getAll("camera")
        const answers = formData.getAll("answer")
        const trainings = formData.getAll("training")
        const helpings = formData.getAll("helping")
        const classworks = formData.getAll("classwork")
        let scores = []
        for (let i in table.scores){
            scores.push({
                name:table.scores[i].name,
                attendence:attendences[i]==="false" ? false : true,
                camera:Number(cameras[i]),
                answer:Number(answers[i]),
                training:Number(trainings[i]),
                helping:Number(helpings[i]),
                classwork:Number(classworks[i]),
                sum:Number(cameras[i])+Number(answers[i])+Number(trainings[i])+Number(helpings[i])+Number(classworks[i])
            })
        }
        const request = (await axios.patch("http://127.0.0.1:3000/update-table",{id:group.id,level:level,newlevel:Number(formData.get("level")),scores:scores})).data
        if (!request.result){
            setExists(true)
            setTimeout(()=>{
                setExists(false)
            },5000)
        }else{
            setGroup(request.group)
            setUptable(false)
        }
    }

    async function deleteTable() {
        const request = (await axios.patch("http://127.0.0.1:3000/delete-table",{id:group.id,level:level})).data
        if (request.result){
            setGroup(request.group)
            setUptable(false)
        }
    }

    return(
        <>
        <div className="fixed inset-0 w-full min-h-screen overflow-y-auto backdrop-blur-xs bg-black/50 flex flex-col items-center justify-center z-1000 p-4">
            <div className={`relative border w-9/10 max-w-5xl max-[769px]:w-96/100 max-h-[88vh] overflow-y-auto p-7 max-[376px]:p-5 rounded-2xl flex flex-col gap-5 shadow-2xl ${dark ? "bg-[#111827] text-[#f3f4f6] border-[#293548]" : "bg-white text-[#111827] border-[#e5e7eb]"}`}>
                <form onSubmit={changeTable} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-bold uppercase tracking-wider">Level:</p>
                        <input type="text" name="level" id="level" defaultValue={level} required placeholder="Enter level..." className={`w-64 max-[376px]:w-full h-11 px-4 rounded-xl border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                    </div>
                    {!exists ? "" : <p className={`text-xs font-semibold ${dark ? "text-rose-400" : "text-rose-600"}`}>Table for this level already exists</p>}
                    <p className="text-xs font-bold uppercase tracking-wider">Scores:</p>
                    <div className="w-full overflow-x-auto">
                        <table className={`w-full text-left border-collapse border rounded-xl ${dark ? "border-[#243044]" : "border-[#e5e7eb]"}`}>
                            <thead>
                                <tr className={dark ? "bg-[#192234] text-[#d1d5db] text-xs uppercase" : "bg-[#f9fafb] text-[#4b5563] text-xs uppercase"}>
                                    <th className="py-3 px-3 border-b border-inherit">Student</th>
                                    <th className="py-3 px-3 border-b border-inherit">Attendence</th>
                                    <th className="py-3 px-3 border-b border-inherit">Camera</th>
                                    <th className="py-3 px-3 border-b border-inherit">Answer</th>
                                    <th className="py-3 px-3 border-b border-inherit">Training</th>
                                    <th className="py-3 px-3 border-b border-inherit">Helping</th>
                                    <th className="py-3 px-3 border-b border-inherit">Classwork</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {table.scores.map((student,ind)=>{
                                    return(
                                        <tr key={ind} className={`border-b last:border-b-0 ${dark ? "border-[#1f2937]" : "border-[#e5e7eb]"}`}>
                                            <th className="py-2.5 px-3 font-semibold">{student.name}</th>
                                            <th className="py-2.5 px-3 font-normal"><select name="attendence" id="attendence" defaultValue={student.attendence} className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`}><option value="true">Yes</option><option value="false">No</option></select></th>
                                            <th className="py-2.5 px-3 font-normal"><input type="number" name="camera" id="camera" min="0" defaultValue={student.camera} className={`w-20 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`} /></th>
                                            <th className="py-2.5 px-3 font-normal"><input type="number" name="answer" id="answer" min="0" defaultValue={student.answer} className={`w-20 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`} /></th>
                                            <th className="py-2.5 px-3 font-normal"><input type="number" name="training" id="training" min="0" defaultValue={student.training} className={`w-20 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`} /></th>
                                            <th className="py-2.5 px-3 font-normal"><input type="number" name="helping" id="helping" min="0" defaultValue={student.helping} className={`w-20 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`} /></th>
                                            <th className="py-2.5 px-3 font-normal"><input type="number" name="classwork" id="classwork" min="0" defaultValue={student.classwork} className={`w-20 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${dark ? "bg-[#192234] border-[#293548] text-white" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827]"}`} /></th>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-row max-[376px]:flex-col justify-between gap-3 pt-1">
                        <button type="button" className={`h-11 px-5 rounded-xl text-sm font-bold cursor-pointer border transition-colors ${dark ? "bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/25" : "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100"}`} onClick={()=>{deleteTable()}}>Delete table</button>
                        <button className={`h-11 px-6 rounded-xl text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>Submit Changes</button>
                    </div>
                </form>
                <button onClick={()=>{
                    setUptable(false)
                }} className={`absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center font-bold cursor-pointer transition-colors ${dark ? "bg-[#192234] text-[#d1d5db] hover:bg-[#222e46] hover:text-white" : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb] hover:text-[#111827]"}`}>X</button>
            </div>
        </div>
        </>
    )
}

export default UpdateTable
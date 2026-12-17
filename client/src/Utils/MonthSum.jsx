import axios from "axios"
import { useContext, useEffect, useState } from "react"
import ThemeContext from "../Contexts/ThemeProvider"

const MonthSum = ({group,setSum})=>{

    const [monthsum,setMonthsum] = useState(false)
    const {dark} = useContext(ThemeContext)

    async function getSum() {
        const request = (await axios.post("http://127.0.0.1:3000/month-sum",{id:group.id})).data
        return request
    }

    useEffect(()=>{
        getSum().then(data=>setMonthsum(data))
    },[])

    if (!monthsum){
        return("Loading...")
    }

    return(
        <>
        <div className="fixed inset-0 w-full min-h-screen overflow-y-auto backdrop-blur-xs bg-black/50 flex flex-col items-center justify-center z-1000 p-4">
            <div className={`relative border w-8/10 max-w-2xl max-[769px]:w-95/100 max-h-[88vh] overflow-y-auto p-7 max-[376px]:p-5 rounded-2xl flex flex-col gap-5 shadow-2xl ${dark ? "bg-[#111827] text-[#f3f4f6] border-[#293548]" : "bg-white text-[#111827] border-[#e5e7eb]"}`}>
                <h2 className="text-xl font-extrabold pr-8">This month sum</h2>
                <div className="w-full overflow-x-auto">
                    <table className={`w-full text-left border-collapse rounded-xl overflow-hidden border ${dark ? "border-[#243044]" : "border-[#e5e7eb]"}`}>
                        <thead>
                            <tr className={dark ? "bg-[#192234] text-[#d1d5db] text-xs uppercase" : "bg-[#f9fafb] text-[#4b5563] text-xs uppercase"}>
                                <th className="py-3 px-4 border-b border-inherit">Student's name</th>
                                <th className="py-3 px-4 border-b border-inherit text-right">Month sum</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {monthsum.map((stud,ind)=>{
                                return(
                                    <tr key={ind} className={`border-b last:border-b-0 ${dark ? "border-[#1f2937] hover:bg-[#162032]" : "border-[#e5e7eb] hover:bg-[#f9fafb]"}`}>
                                        <td className="py-3 px-4 font-semibold">{stud.name}</td>
                                        <td className={`py-3 px-4 font-extrabold text-right ${dark ? "text-emerald-400" : "text-emerald-600"}`}>{stud.sum}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
                <button onClick={()=>{
                    setSum(false)
                }} className={`absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center font-bold cursor-pointer transition-colors ${dark ? "bg-[#192234] text-[#d1d5db] hover:bg-[#222e46] hover:text-white" : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb] hover:text-[#111827]"}`}>X</button>
            </div>
        </div>
        </>
    )
}

export default MonthSum
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import AuthContext from "../Contexts/AuthProvider"
import axios from "axios"
import Header from "../Utils/Header"
import ThemeContext from "../Contexts/ThemeProvider"

const Signup = () => {

    const navigate = useNavigate()
    const {curr,setCurr,logged,setLogged,CheckCurr} = useContext(AuthContext)
    const {dark} = useContext(ThemeContext)
    const [show,setShow] = useState(false)
    const [pass,setPass] = useState(false)
    const [email,setEmail] = useState(false)
    const [user,setUser] = useState(false)

    useEffect(()=>{
        if (typeof curr === "object"){
            navigate("/")
        }else{
        CheckCurr(curr).then(data=>{
            if (data.result){
                navigate("/")
            }
        })
        }
    },[])

    async function Signup(e){
        e.preventDefault()
        const userinfo = {
            username:e.target.username.value,
            email:e.target.email.value,
            password:e.target.password.value
        }

        const request = await axios.post("http://127.0.0.1:3000/signup",userinfo)


        if (request.data.result){
            navigate("/signin")
        }else{
            if (!request.data.username){
                setUser(true)
            }if (!request.data.password){
                setPass(true)
            }if (!request.data.email){
                setEmail(true)
            }
        }
    }

    return (
        <>
        <div className={`w-full min-h-screen flex flex-col items-center transition-colors duration-200 ${dark ? "bg-[#0b0f17] text-[#f3f4f6]" : "bg-[#f4f6f8] text-[#111827]"}`}>
            <Header />
            <div className="w-105 max-[376px]:w-92/100 flex flex-row items-center justify-between mt-7 text-sm font-semibold">
                <Link to="/" className={dark ? "text-[#9ca3af] hover:text-white" : "text-[#4b5563] hover:text-[#111827]"}>← Home</Link>
                <Link to="/signin" className={dark ? "text-emerald-400 hover:underline" : "text-emerald-600 hover:underline"}>Already registered? Signin</Link>
            </div>
            <form onSubmit={Signup} className={`mt-4 w-105 max-[376px]:w-92/100 p-8 max-[376px]:p-6 rounded-2xl border flex flex-col gap-4 ${dark ? "bg-[#111827] border-[#1f2937]" : "bg-white border-[#e5e7eb] shadow-2xs"}`}>
                <h2 className="text-2xl font-extrabold tracking-tight mb-1">Signup</h2>
                <input type="text" name="username" id="username" placeholder="Create username..." required className={`h-12 px-4 rounded-xl border text-sm outline-none transition-colors ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`}/>
                {user ? <p className={`text-xs font-semibold px-1 ${dark ? "text-rose-400" : "text-rose-600"}`}>User with this username already exists</p> : ""}
                <input type="email" name="email" id="email" placeholder="Enter your email..." required className={`h-12 px-4 rounded-xl border text-sm outline-none transition-colors ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                {email ? <p className={`text-xs font-semibold px-1 ${dark ? "text-rose-400" : "text-rose-600"}`}>User with this email already exists</p> : ""}
                <input type={show ? "text" : "password"} name="password" id="password" placeholder="Create your password..." required className={`h-12 px-4 rounded-xl border text-sm outline-none transition-colors ${dark ? "bg-[#192234] border-[#293548] text-white placeholder:text-[#6b7280] focus:border-emerald-400" : "bg-[#f9fafb] border-[#d1d5db] text-[#111827] placeholder:text-[#9ca3af] focus:border-emerald-600 focus:bg-white"}`} />
                {pass ? <p className={`text-xs font-semibold px-1 ${dark ? "text-rose-400" : "text-rose-600"}`}>Password has to be atleast 8 characters</p> : ""}
                <label className="flex flex-row items-center gap-2.5 text-sm cursor-pointer select-none">
                    <input type="checkbox" name="check" id="check" onChange={()=>{setShow(!show)}} className="w-4 h-4 rounded accent-emerald-600 cursor-pointer" />
                    <span className={dark ? "text-[#d1d5db]" : "text-[#374151]"}>Show password</span>
                </label>
                <button className={`h-12 mt-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${dark ? "bg-emerald-500 text-[#090d16] hover:bg-emerald-400" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>Submit</button>
            </form>
        </div>
        </>
    )
}

export default Signup
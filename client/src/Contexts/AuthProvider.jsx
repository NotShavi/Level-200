import { createContext, useEffect, useState } from "react";
import axios from "axios";


const AuthContext = createContext()

const AuthProvider = ({children}) => {
    const [curr,setCurr] = useState(JSON.parse(localStorage.getItem("curr")) || false)
    const [logged,setLogged] = useState(false)

    
    const CheckCurr = async (id)=>
    {
        const check = await axios.post("http://127.0.0.1:3000/check-user",{id:id})
        return check.data
    }

    useEffect(()=>{
        CheckCurr(curr).then(data=>{
            if (data.result){
                setCurr({id:JSON.parse(localStorage.getItem("curr")),user:data.username,groups:data.groups})
                setLogged(true)
            }else{
                setCurr(false)
            }
        })
    },[])
    
    

    return(
        <AuthContext.Provider value={{curr,setCurr,logged,setLogged,CheckCurr}}> 
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
export {AuthProvider}
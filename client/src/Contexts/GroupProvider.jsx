import { createContext, useContext, useState } from "react";
import AuthContext from "./AuthProvider";
import axios from "axios";
import { useNavigate } from "react-router";


const GroupContext = createContext()

const GroupProvider = ({children}) => {

    const [group,setGroup] = useState(false)
    const {curr,setCurr} = useContext(AuthContext)
    const navigate = useNavigate()

    async function getGroup(id) {
        const info = (await axios.post("http://127.0.0.1:3000/group-details",{id:id,curr:JSON.parse(localStorage.getItem("curr"))||false})).data
        if (info.result){
            setGroup(info)
        }else{
            navigate("/")
        }
        return info
    }



    return(
        <GroupContext.Provider value={{group,setGroup,getGroup}}>
            {children}
        </GroupContext.Provider>
    )
}

export default GroupContext
export {GroupProvider}
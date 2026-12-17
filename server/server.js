const crypto = require("crypto")
const bcrypt = require('bcrypt')
const express = require("express")
const fs = require("fs")
const cors = require("cors")



let users = JSON.parse(fs.readFileSync("users.json","utf-8"))
let groups = JSON.parse(fs.readFileSync("groups.json","utf-8"))

const app = express()
app.use(express.json())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
// Functions


async function createUser(username,email,password) {
    const user = {
        id: crypto.randomUUID(),
        username: username,
        email: email,
        password: await bcrypt.hash(password, 10),
        groups:[]
    }

    return user
}

async function createGroup(curr,name,speed,people){
    const group = {
        id: crypto.randomUUID(),
        name:name,
        creator:curr,
        speed:speed,
        people:people,
        tables:[]
    }

    return group
}



// GET/POST

app.post("/signin",async (req,res)=>{
    const {userinfo,password} = req.body
    const user = users.find(us => us.email === userinfo || us.username === userinfo)
    if (user){
        const isPasswordCorrect = await bcrypt.compare(password,user.password)
        if (isPasswordCorrect){
            res.json({
                result:true,
                id:user.id
            })
        }else{
            res.json({result:false})
        }
    }else{
        res.json({result:false})
    }
})


app.post("/check-user",(req,res)=>{
    const {id} = req.body
    const user = users.find(us => us.id === id)
    if (!user){
        res.json({result:false})
    }else{
        const userGroups = []
        groups.forEach(gr => {
            if (user.groups.includes(gr.id)){
                userGroups.push({group:gr.name,id:gr.id})
            }
        })

        res.json({result:true,username:user.username,groups:userGroups})
    }
})


app.post("/group-details",(req,res)=>{
    const {id,curr} = req.body

    const group = groups.find(gr => gr.id === id)

    if (!group){
        return res.json({result:false})
    }

    if (group.creator === curr){
        group.tables.sort((a,b)=>b.level-a.level)
        res.json({...group,result:true})
    }else{
        res.json({result:false})
    }
})

// POST

app.post("/signup",async (req,res)=>{
    const {username,email,password} = req.body

    const message = {
        username:true,
        email:true,
        password:true,
        result:true
    }

    if (users.find(user=>user.username===username)){
        message.username = false
        message.result = false
    }

    if (users.find(user=>user.email===email)){
        message.email = false
        message.result = false
    }

    if (password.length<8){
        message.password = false
        message.result = false
    }

    if (!message.result){
        res.json(message)
    }else{
        const newUser = await createUser(username,email,password)
        users.push(newUser)
        fs.writeFileSync("users.json",JSON.stringify(users),"utf-8")
        res.json(message)
    }
})


app.post("/create-group",async (req,res)=>{
    const {curr,name,speed,people} = req.body
    if (people.length === 0){
        res.json({result:false})
    }else{
        const newGroup = await createGroup(curr,name,speed,people)
        groups.push(newGroup)
        fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")
        users = users.map(user=>{
            if (user.id===curr){
                user.groups = [...user.groups,newGroup.id]
                return user
            }else{
                return user
            }
        })
        fs.writeFileSync("users.json",JSON.stringify(users),"utf-8")
        const userGroups = []
        groups.forEach(gr => {
            if (users.find(user=>user.id===curr).groups.includes(gr.id)){
                userGroups.push({group:gr.name,id:gr.id})
            }
        })
        res.json({result:true,curr:userGroups})
    }
})



app.post("/new-table",(req,res)=>{
    const {id,level,scores} = req.body

    let exists = false
    let returnGroup = []

    groups = groups.map(group => {
        if (group.id === id){
            if (group.tables.find(tabl => tabl.level === level)){
                exists = true
                returnGroup = group
                return group
            }else{
                const tables = [...group.tables,{level:level,scores:scores}]
                group.tables = tables
                returnGroup = group
                return group
            }
        }else{
            return group
        }
    })

    if (exists){
        res.json({group:returnGroup,result:false})
    }else{
        fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")
        returnGroup.tables.sort((a,b)=>b.level-a.level)
        res.json({group:returnGroup,result:true})
    }
    
})


app.post("/month-sum",(req,res)=>{
    const {id} = req.body

    let sum = []
    const group = groups.find(gr=>gr.id===id)
    let tables = [...group.tables]
    tables.sort((a,b)=>b.level-a.level)
    for (let i in group.people){
        let total = 0
        for (let x of tables.slice(0,group.speed*4)){
            if (x.scores.length<=i){

            }else{
                total+=x.scores[i].sum
            }
        }
        sum.push({name:group.people[i],sum:total})
    }
    sum.sort((a,b)=>b.sum-a.sum)
    res.json(sum)
})


// DELETE

app.patch("/delete-group",(req,res)=>{
    console.log(req.body)
    const {id,curr} = req.body
    const group = groups.find(gr => gr.id === id)

    if (!group){
        return res.json({result:false})
    }

    if (group.creator === curr){
        groups.splice(groups.indexOf(group),1)
        fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")
        users = users.map(user => {
            if (user.groups.includes(group.id)){
                user.groups.splice(user.groups.indexOf(group.id),1)
                return user
            }else{
                return user
            }
        })
        fs.writeFileSync("users.json",JSON.stringify(users),"utf-8")
        res.json({result:true})
    }else{
        res.json({result:false})
    }
})

// PATCH

app.patch("/delete-table",(req,res)=>{
    const {id,level} = req.body

    let returnGroup = []

    groups = groups.map(group => {
        if (group.id === id){
            group.tables = group.tables.filter(table=>table.level!==level)
            returnGroup = group
            return group
        }else{
            return group
        }
    })

    fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")

    res.json({group:returnGroup,result:true})
})





app.patch("/update-table",(req,res)=>{
    const {id,level,newlevel,scores} = req.body

    let returnGroup = []
    let result = true

    groups = groups.map(group=>{
        if (group.id === id){
            group.tables = group.tables.map(table=>{
                if (table.level === level){
                    if (level !== newlevel && group.tables.find(tab => tab.level === newlevel)){
                        result = false
                        return table
                    }else{
                        table = {level:newlevel,scores:scores}
                        return table
                    }
                }else{
                    return table
                }
            })
            returnGroup = group
            return group
        }else{
            return group
        }
    })

    if (result){
        fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")
        res.json({group:returnGroup,result:result})
    }else{
        res.json({group:returnGroup,result:result})
    }
})

app.patch("/edit-people",(req,res)=>{
    const {id,people} = req.body
    let returnGroup = []
    let result = true
    groups = groups.map(group=>{
        if (group.id===id){
            if (people.length!==0){
                group.people = people
            }else{
                result = false
            }
            returnGroup = group
            return group
        }else{
            return group
        }
    })
    
    if (!result){
        res.json({result:false})
    }else{
        fs.writeFileSync("groups.json",JSON.stringify(groups),"utf-8")
        res.json({group:returnGroup,result:true})
    }
})


// Listen

app.listen(3000,()=>{
    console.log("Server running...")
})
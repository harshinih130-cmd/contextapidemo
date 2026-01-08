import React from 'react'
import  { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
// import { useState } from 'react'
function Login() {
    const {name,setName,Pwd,setPwd,profileinfo,setProfileInfo}=useContext(LoginContext)

    // const [name,setName]=useState("")
    // const [pwd,setPwd]=useState("")
    // const [Profileinfo,setprofileInfo]=useState(false)

    const show=()=>{
        if (name==="harshini" && Pwd==="harsh@130")
            setProfileInfo(true)
        else
            setProfileInfo(false)
    }

  return (
    <div>
     <input type="text" onChange={(e)=>setName(e.target.value)} placeholder='Enter your username'></input>
        <br></br>
     <input type="password" onChange={(e)=>setPwd(e.target.value)}  placeholder='Enter your password...'></input>
     <br></br>
     <input type="button" onClick={()=>show()} value="Login"></input>
     <br></br>
     {profileinfo===false && <font color='red'>Invalid User!!</font>}
    </div>
  )
}

export default Login

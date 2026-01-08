import React, { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
// import { useState } from 'react'
function Login() {
    const {setName,setProfileInfo}=useContext(LoginContext)
    // const [name,setName]=useState("")
    // const [pwd,setPwd]=useState("")
    // const [Profileinfo,setprofileInfo]=useState(false)
    // const show=()=>{
    //     if (name==="harshini" && pwd==="harsh@130")
    //         setprofileInfo(true)
    //     else
    //         setprofileInfo(false)
    // }

  return (
    <div>
     <input type="text" onChange={(e)=>setName(e.target.value)} placeholder='Enter your username'></input>
        <br></br>
     <input type="password"  placeholder='Enter your password...'></input>
     <br></br>
     <input type="button" onClick={()=>setProfileInfo(true)} value="Login"></input>
     <br></br>
     {/* {(Profileinfo && "Valid User :"+name+"!") || "Invalid User"} */}
    </div>
  )
}

export default Login

import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
 


const Login = () => {
  let {newuser}=useParams()
  let navi=useNavigate()
  let handlechange =()=>{
    navi("/")
    
   
  
  }
  return (
    <div>
        <p>Login-{newuser}</p>
        <button onClick={handlechange}>Move to home</button>
       
    </div>
  )
}

export default Login
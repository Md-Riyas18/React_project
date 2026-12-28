import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const [datas, setDatas] = useState({useremail: "", userpassword: "" })
    const[storage,setStorage]=useState([])
    const nav =useNavigate()
    const HandleInput = (e) => {
        
        setDatas({...datas,[e.target.name]:e.target.value})

    }

    const HandleForm = (e) => {
        e.preventDefault()
         if (
            datas.useremail.trim() === "" ||
            datas.userpassword.trim() === ""
        ) {
            alert("Please fill all fields")
            return
        }

        const details = JSON.parse(localStorage.getItem("UserDetails"))
        const finding = details.find((e, i) => e.useremail == datas.useremail && e.userpassword == datas.userpassword)
        
        localStorage.setItem("isActive", JSON.stringify(finding))
        alert("Successfully Login")
        setDatas({ useremail: "", userpassword: "" })
        nav("/Dashboard")

    }


  return (
      <>
      
          <form onSubmit={HandleForm}>

    
              <input type="email" name='useremail' onChange={HandleInput}  value={ datas.useremail} placeholder='Enter The Email' />
              <input type="text" name='userpassword' onChange={HandleInput} value={datas.userpassword} placeholder='Enter The Password' />
              <input type="submit" value={"Submit"} />

          </form>
      
      </>
  )
}

export default Login
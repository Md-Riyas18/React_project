import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LocalStorage = () => {

    const [datas, setDatas] = useState({ username: "", useremail: "", userpassword: "" })
    const [storage, setStorage] = useState([])
    const nav = useNavigate()
    
    const HandleInput = (e) => {
        
        setDatas({...datas,[e.target.name]:e.target.value})

    }

    const HandleForm = (e) => {
        e.preventDefault()
         if (
            datas.username.trim() === "" ||
            datas.useremail.trim() === "" ||
            datas.userpassword.trim() === ""
        ) {
            alert("Please fill all fields")
            return
        }

        const details = JSON.parse(localStorage.getItem("UserDetails")) || []
        const copy = { id: Date.now(), username: datas.username, useremail: datas.useremail, userpassword: datas.userpassword }
        details.push(copy)
        localStorage.setItem("UserDetails", JSON.stringify(details))
        // alert("Successfully Register")
        setDatas({ username: "", useremail: "", userpassword: "" })
        nav("/Login")

    }


  return (
      <>
      
          <form onSubmit={HandleForm}>

              <input type="text" name='username' onChange={HandleInput} value={datas.username} placeholder='Enter The Name' /> 
              <input type="email" name='useremail' onChange={HandleInput}  value={ datas.useremail} placeholder='Enter The Email' />
              <input type="text" name='userpassword' onChange={HandleInput} value={datas.userpassword} placeholder='Enter The Password' />
              <input type="submit" value={"Submit"} />

          </form>
      
      </>
  )
}

export default LocalStorage
import { useEffect, useState } from "react";

const Dashboard = () => {

 const [showing,setShowing] = useState({})


 const getDatas = ()=>{
  const getDatas = JSON.parse(localStorage.getItem("isActive"))

 setShowing(getDatas)
 }

 useEffect(()=>{
  getDatas()
 },[])

  return (
    <>
      <div>
        <h2>{showing.name}</h2>
        <p>{showing.password}</p>
        <p>{showing.email}</p>
      </div>
    </>
  );
};

export default Dashboard;
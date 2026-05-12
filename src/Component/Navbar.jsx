import React, { useState } from "react";
import { NavLink, useNavigate, Navigate } from "react-router-dom";
function Navbar() {
    let nav = useNavigate();
    let [count, setcount] = useState(0)
    let handleclick = () => {
        alert("Please Login first to access Dashboard")
    }
    return (
        <div className='bg-blue-200 fixed z-2 h-22 text-black flex w-full items-center justify-around max-[500px]:h-18'>
            <div className="flex justify-start gap-3 items-center max-[380px]:w-[70%]">
                <div className="dropdown">
                    <button className="dropbtn text-2xl">☰</button>
                    <div className="dropdown-content text-xs font-semibold">
                        <NavLink to="/" >Home</NavLink>
                        <NavLink to="/dashboard/dashcopy"  >Dashboard</NavLink>
                        <NavLink to="/about" >About</NavLink>
                        <NavLink to="/contact" >Contact</NavLink>
                    </div>
                </div>
                <h2 className=" italic text-3xl text-blue-700 text-2xl font-bold max-[500px]:text-2xl">Task-Whiz</h2>
            </div>
            {count == 5 && <Navigate to="/" />}
            <div className="nav w-[30%] font-semibold flex justify-between max-[800px]:text-sm max-[800px]:w-[40%] max-[500px]:text-xs max-[500px]: max-[450px]:w-[50%]">
                <NavLink to="/" >Home</NavLink>
                <NavLink to="/dashboard/dashcopy"  >Dashboard</NavLink>
                <NavLink to="/about" >About</NavLink>
                <NavLink to="/contact" >Contact</NavLink>
            </div>
            <div>
                <NavLink to="/login" className="login pr-4 pl-4 bg-blue-800 text-white p-2 rounded font-semibold max-[800px]:bg-transparent max-[800px]:text-black max-[500px]:text- max-[450px]:p-0 max-[500px]:" >Login <i class="fa-solid fa-user"></i></NavLink>
                <NavLink to="/login" className="loginlogo pr-4 pl-4 bg-blue-800 text-white p-2 rounded font-semibold max-[800px]:bg-transparent max-[800px]:text-black max-[500px]:text- max-[450px]:p-0 max-[500px]:" ><i class="fa-solid fa-user"></i></NavLink>
            </div>
        </div>
    )
}

export default Navbar;
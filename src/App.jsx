import React, { createContext, useContext, useState } from 'react'
import { Route, Routes, Link, NavLink, useLocation } from "react-router-dom";
import About from './Component/About'
import Home from './Component/Home'
import Contact from './Component/Contact'
import Login from './Component/Login'
import Error from './Component/Error'
import Navbar from "./Component/Navbar";
import Dashboard from "./Component/Dashboard"
import Register from "./Component/Register"
// import ProtectedRoute from "./Component/ProtectedRoute";
import './App.css'
import Addnewtask from "./Component/Addnewtask";
import Taskstatus from "./Component/Taskstatus";
import TaskComp from "./Component/TaskComp"
import { store } from "./redux/store"
import { Provider } from 'react-redux';

export default function App() {
    let location = useLocation();

    return (
        <Provider store={store} >
            {!location.pathname.includes("dashboard") && <Navbar />}
            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/dashboard" element={<Dashboard />}>
                    <Route path='/dashboard/dashcopy' element={<TaskComp name="Dashboard" />}> </Route>
                    <Route path='/dashboard/completedtask' element={<TaskComp name="Compelete" />}> </Route>
                    <Route path='/dashboard/panddingtask' element={<TaskComp name="Pending" />}> </Route>
                    <Route path='/dashboard/progresstask' element={<TaskComp name="Progress" />}> </Route>
                    <Route path='/dashboard/deployedtask' element={<TaskComp name="Deployed" />}> </Route>
                    <Route path='/dashboard/deferredtask' element={<TaskComp name="Deferred" />}> </Route>
                    <Route path='/dashboard/addnewtask' element={<Addnewtask />}> </Route>
                    <Route path='/dashboard/taskstats' element={<Taskstatus />}> </Route>
                </Route>
                <Route path="/about" element={<About />}></Route>
                <Route path="/contact" element={<Contact />}></Route>
                <Route path="/login" element={<Login />}></Route>
                <Route path="/*" element={<Error />}></Route>
                <Route path="/register" element={<Register />}></Route>
            </Routes>
        </Provider>
    )
}
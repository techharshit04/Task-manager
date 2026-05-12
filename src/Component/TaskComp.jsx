import { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { updatetask } from "../redux/actions/addtodo";

export default function TaskComp({ name }) {
    let { tasks: todos } = useSelector(state => state.taskReducer);
    let dispatch = useDispatch();
    let change = (i, data) => {
        dispatch(updatetask(i, data));
    }

    return (
        <div className=" w-full text-black mt-2 flex flex-col justify-center items-center m-auto">
            <div className="w-[70%] ml-[25%] text-black mt-2 flex flex-col justify-center items-center max-[1000px]:ml-[29%] max-[535px]:ml-[50%]">
                <div className="flex w-full justify-center items-center ">
                    <h2 className=" flex w-full justify-center items-center text-2xl font-bold">{name} Task</h2>
                </div>
                {todos.length ? <div className='flex justify-around w-full flex-wrap h-full'>
                    {name === "Dashboard" ? todos.map((v, i) => (
                        <div className=' p-5 mt-12 rounded-xl w-70 h-full flex flex-col justify-center items-center inset-shadow-sm inset-shadow-blue-900 max-[430px]:w-65'>
                            <div className='bg-green-200 p-6 w-full rounded text-2xl font-semibold flex justify-center items-center'>
                                {v.title}
                            </div>
                            <div className='mt-4 w-full flex justify-center'>{v.description}</div>
                            <div className='flex justify-between w-full mt-5'>
                                <div>
                                    <h4 className='font-bold'>Start Date</h4>
                                    <h4>{v.startdate}</h4></div>
                                <div>
                                    <h4 className='font-bold'>End Date</h4>
                                    <h4>{v.enddate}</h4>
                                </div>
                            </div>
                            <div className='mt-5 flex justify-around items-center w-full'>
                                <div className='bg-green-200 p-2 w-40 flex rounded-xl text-green-900 font-bold justify-center items-center'>
                                    <select name="" id="" onChange={(e) => { change(i, { ...v, status: e.target.value }) }} disabled={["Compelete", "Deployed", "Deferred"].includes(v.status)}>
                                        <option>{v.status}</option>
                                        <option>Pending</option>
                                        <option>Progress</option>
                                        <option>Compelete</option>
                                    </select>
                                </div>
                                <div>{v.priority}</div>
                            </div>
                        </div>
                    ))
                        :
                        todos.filter((a) => { return a.status == name }).map((v, i) => (
                            <div className='w-70 p-9 mt-12 rounded-xl h-full flex flex-col justify-center items-center inset-shadow-sm inset-shadow-blue-900'>
                                <div className='bg-green-200 p-6 w-full rounded text-2xl font-semibold flex justify-center items-center'>
                                    {v.title}
                                </div>
                                <div className='mt-4 w-full flex justify-center'>{v.description}</div>
                                <div className='flex justify-between w-full mt-5'>
                                    <div>
                                        <h4 className='font-bold'>Start Date</h4>
                                        <h4>{v.startdate}</h4></div>
                                    <div>
                                        <h4 className='font-bold'>End Date</h4>
                                        <h4>{v.enddate}</h4>
                                    </div>
                                </div>
                                <div className='mt-5 flex justify-around items-center w-full'>
                                    <div className='bg-green-200 p-2 w-40 flex rounded-xl text-green-900 font-bold justify-center items-center'>{v.status}</div>
                                    <div>{v.priority}</div>
                                </div>
                            </div>
                        ))}
                </div>
                    :
                    <div className="h-full flex justify-center items-center">
                        <h3 >no task found  <NavLink className="text-blue-800 hover:underline" to="/dashboard/addnewtask">Add new task</NavLink></h3>
                    </div>
                }
            </div>
        </div>

    )
}
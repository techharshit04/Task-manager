import { NavLink } from "react-router-dom"

function Register() {
    return (
        <div className="w-full flex justify-center">
            <div className="w-[85%] flex justify-between mt-35 max-[900px]:w-[95%] max-[500px]:mt-25">
                <div className="loginimg bg-blue-400 w-[40%] max-[800px]:w-[50%]">
                    <img src="/pic6.png" alt="" className="w-full h-120" />
                </div>
                <div className="w-[60%] bg-blue-200 flex flex-col items-start justify-center p-[5%] max-[800px]:w-[50%] max-[500px]:w-full">
                    <h2 className="text-4xl text-blue-700 font-bold max-[500px]:text-2xl">Login</h2>
                    <div className="w-full mt-10 max-[500px]:text-sm max-[500px]:mt-5">
                        <h5 className="font-bold">Email</h5>
                        <input type="text" placeholder="Enter email" className=" border-2 rounded w-full mt-1 p-2" />
                    </div>
                    <div className="w-full mt-10 max-[500px]:text-sm max-[500px]:mt-5">
                        <h5 className="font-bold">Password</h5>
                        <input type="text" placeholder="Enter Password" className=" border-2 rounded w-full mt-1 p-2" />
                    </div>
                     <div className="w-full mt-10  max-[500px]:text-sm max-[500px]:mt-5">
                        <h5 className="font-bold">Confirm Password</h5>
                        <input type="text" placeholder="Confirm your Password" className=" border-2 rounded w-full mt-1 p-2" />
                    </div>
                    <h5 className="mt-5 text-lg max-[500px]:text-sm">New User ? <NavLink to="/register"><span className="underline text-blue-500">Register Here</span></NavLink></h5>
                    <button className="bg-blue-900 rounded p-1 w-30 mt-6 text-white text-lg font-semibold max-[500px]:text-sm" onClick={() => {
                        localStorage.setItem("loggedin", true)
                    }}>Login</button>
                </div>
            </div>
        </div>
    )
}

export default Register;
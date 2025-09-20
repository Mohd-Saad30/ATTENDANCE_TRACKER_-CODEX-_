import { useState } from "react";

function Login() {

    const [formData,setFormData]=useState({email:"",password:""})
    // const [error, setError] = useState("");
    const handleChange=(e)=>{
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError("");
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formData.email,"   ",formData.password);
        setFormData({email:"",password:""})
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-300 flex items-center justify-center px-2">
        <div className="bg-white bg-opacity-80 rounded-3xl shadow-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden">
          <div className="flex flex-col justify-center items-center p-6 md:p-10 w-full md:w-1/2">
            <form
              className="w-full max-w-sm flex flex-col"
              onSubmit={handleSubmit}
            >
              <h2 className="mb-4 text-gray-800 text-center font-bold tracking-wide text-2xl">
                Login
              </h2>
              <h2 className="mb-6 text-indigo-700 text-center font-bold text-xl">
                University Name
              </h2>
              <input
                className="mb-4 px-4 py-3 border border-indigo-400 rounded text-base focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition outline-none"
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="username"
                required
              />
              <input
                className="mb-4 px-4 py-3 border border-indigo-400 rounded text-base focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition outline-none"
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                className="bg-gradient-to-r from-indigo-400 to-purple-600 text-white rounded py-3 text-base font-semibold cursor-pointer mt-2 transition hover:from-indigo-500 hover:to-purple-900 shadow-lg"
                type="submit"
              >
                Sign In
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-indigo-100 to-purple-100 p-6 md:p-8 w-full md:w-1/2">
            <div className="mb-4 text-lg font-semibold text-indigo-700 text-center">
              <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text ">
                Welcome to student portal
              </span>
            </div>
            <img
              className="rounded-lg shadow-md object-cover w-full h-48 md:h-64 "
              src="https://img.freepik.com/free-vector/empty-classroom-interior-with-chalkboard_1308-61229.jpg?semt=ais_incoming&w=740&q=80"
              alt="Classroom"
            />
          </div>
        </div>
      </div>
    );
}

export default Login
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import axios from 'axios'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'

axios.defaults.withCredentials = true;
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)

//   return (
//     <div className="relative flex w-full h-screen overflow-hidden">
//       <ToastContainer/>
//       {loader && <Loader/>}
//       <div
//         className={`absolute lg:z-50 top-0 h-full w-1/2 transition-all duration-700 ease-in-out ${
//           isLogin ? "left-1/2" : "left-0"
//         }`}
//       >
//         <img
//           className="w-full h-full object-cover"
//           src="https://semeq.com/wp-content/uploads/2024/10/equipment-maintenance-management-1.jpg"
//           alt="Background"
//         />
//       </div>

//       <div
//         className={`flex items-center justify-center ${isLogin?"w-screen z-10":"w-0"} lg:w-1/2 h-full bg-gradient-to-br from-blue-100 via-white to-blue-200`}
//       >
//         <div className="flex flex-col items-center justify-center bg-white shadow-2xl rounded-3xl p-10 lg:w-[400px]">
//           <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-8">
//             Welcome Back !
//           </h1>

//           <div className="flex flex-col gap-6 w-full">
//             <div className="flex flex-col text-left">
//               <label className="text-lg font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="text"
//                 onChange={(e)=>{setemaillog(e.target.value)}}
//                 id="emaillog"
//                 placeholder="Enter your email"
//                 className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>

//             <div className="flex flex-col text-left">
//               <label className="text-lg font-medium text-gray-700 mb-1">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 onChange={(e)=>{
//                   setpasswordlog(e.target.value)
//                 }}
//                 id="passwordlog"
//                 placeholder="Enter your password"
//                 className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>

//             <button onClick={()=>{
//               handleLogin();
//             }} className="cursor-pointer mt-6 bg-blue-600 text-white py-2 rounded-lg text-xl font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105">
//               Sign In
//             </button>
//           </div>

//           <p className="mt-6 text-gray-600 text-sm">
//             Don’t have an account?{" "}
//             <span
//               onClick={() => {
//                 setIsLogin(false)
//                 document.getElementById("emaillog").value='';
//                 document.getElementById("passwordlog").value='';

//                 setemaillog('');
//                 setpasswordlog('');
//               }}
//               className="text-blue-500 font-medium hover:underline cursor-pointer"
//             >
//               Sign up
//             </span>
//           </p>
//         </div>
//       </div>

//       <div
//         className={`absolute right-0 flex items-center ${isLogin?"w-0":"w-full"} justify-center lg:w-1/2 h-full bg-gradient-to-br from-blue-100 via-white to-blue-200`}
//       >
//         <div className="flex flex-col items-center justify-center bg-white shadow-2xl rounded-3xl p-10 lg:w-[450px] w-[350px]">
//           <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-8">
//             Create Account
//           </h1>

//           <div className="flex flex-col gap-6 w-full">
//             <div className="flex flex-col text-left">
//               <label className="text-lg font-medium text-gray-700 mb-1">
//                 Name
//               </label>
//               <input
//                 id="fullname"
//                 onChange={(e)=>{
//                   setfullname(e.target.value)
//                 }}
//                 type="text"
//                 placeholder="Enter your full name"
//                 className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>

//             <div className="flex flex-col text-left">
//               <label className="text-lg font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 id="email"
//                 onChange={(e)=>{
//                   setemail(e.target.value)
//                 }}
//                 type="email"
//                 placeholder="Enter your email"
//                 className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>

//             <div className="flex flex-col text-left">
//               <label className="text-lg font-medium text-gray-700 mb-1">
//                 Password
//               </label>
//               <input
//                 id="password"
//                 onChange={(e)=>{
//                   setpassword(e.target.value)
//                 }}
//                 type="password"
//                 placeholder="Create a password"
//                 className="border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               />
//             </div>

//             <button onClick={()=>Register()} className="cursor-pointer mt-6 bg-blue-600 text-white py-2 rounded-lg text-xl font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105">
//               Sign Up
//             </button>
//           </div>

//           <p className="mt-6 text-gray-600 text-sm">
//             Already have an account?{" "}
//             <span
//               onClick={() => {
//                 setIsLogin(true)
//         document.getElementById("email").value='';
//         document.getElementById("fullname").value='';
//         document.getElementById("password").value='';
//         setfullname('');
//         setemail('');
//         setpassword('');
//               }
//               }
//               className="text-blue-500 font-medium hover:underline cursor-pointer"
//             >
//               Log in
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };
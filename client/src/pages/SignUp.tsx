import pattern1 from "../assets/loginpage/pattern1.svg";
import pattern2 from "../assets/loginpage/pattern2.svg";
import {IMAGES} from '../assets/images/images';
import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-[#86a8e7] p-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">

        <div className=" relative hidden md:flex  flex-col justify-center p-0 bg-indigo-50 w-1/2">

         <img src={IMAGES.connections} alt="Decoration" className="w-full self-end bg-amber-500" />
      
          <img src={pattern1} alt="Decoration" className="w-64 absolute  shadow-2xl self-end top-0" />
          <img src={pattern2} alt="Decoration" className="w-64 absolute bottom-0 shadow-2xl self-start" />
          
        </div>


        <div className="flex-1 flex flex-col  bg-[#86a8e7] justify-center p-8">
 <div className="flex mb-2">
     <h2 className="text-xl font-extrabold text-gray-800 text-center">
  Sign up for <span className="text-primary font-extrabold">ExpertEase</span>
</h2>
 </div>

          <form className="space-y-5 w-full max-w-md mx-auto">
          
            <div>
              <label htmlFor="name" className="block text-black font-semibold ">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your name"
              />
            </div>

      
            <div>
              <label htmlFor="email" className="block text-black font-semibold ">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your email"
              />
            </div>
             <div>
              <label htmlFor="email" className="block text-black font-semibold ">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your email"
              />
            </div>

         
            <div className="flex justify-between">
             <div>
                 <label htmlFor="password" className="block text-black font-semibold ">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your password"
              />
             </div>

              <div >
                   <label htmlFor="confirmPassword" className="block text-black font-semibold ">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Confirm your password"
              />
              </div>
            </div>

   
            {/* <div>
           
            </div> */}


            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-1 transition transform hover:scale-105"
            >
              Register
            </button>
          </form>
          <p className="text-center text-black mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:text-black transition"
            >
              Sign In
            </Link>
            <span> here</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

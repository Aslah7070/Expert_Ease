/* eslint-disable @typescript-eslint/no-unused-vars */
import pattern1 from "../assets/loginpage/pattern1.svg";
import pattern2 from "../assets/loginpage/pattern2.svg";
import { IMAGES } from "../assets/images/images";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { SmallTooltip } from "../components/re_usables/ToolTip";
import {  ShieldAlert } from "lucide-react";
import { UserMessages } from "../constants/message.constants";
import { Label } from "../components/ui/Label";
import { Input } from "../components/ui/Input";
import { useFormik } from "formik";
import { userRegister } from "../schemas/user/validations";
import { AuthController } from "../controllers/auth.controller";
import { useDispatch } from "react-redux";

import { PasswordInput } from "../components/re_usables/passwordInputs";

const SignUp = () => {
const dispatch=useDispatch()
const navigate=useNavigate()


  const formik=useFormik({
    initialValues:{
      email:"",
      name:"",
      phone:"",
      password:"",
      confirmPassword:""
    },
    validationSchema:userRegister,
    onSubmit:async(values)=>{
      const {confirmPassword,...userData}=values
         try {
           await AuthController.userSignUp(userData,dispatch,navigate)
         } catch (error) {
          console.log(error)
         }
    }
  })


  
  return (
    <div   className="w-full min-h-screen flex justify-center items-center bg-[#86a8e7] p-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        <div className=" relative hidden md:flex  flex-col justify-center p-0 bg-indigo-50 w-1/2">
          <img
            src={IMAGES.connections}
            alt="Decoration"
            className="w-full h-full self-end "
          />

          <img
            src={pattern1}
            alt="Decoration"
            className="w-64 absolute  shadow-2xl self-end top-0"
          />
          <img
            src={pattern2}
            alt="Decoration"
            className="w-64 absolute bottom-0 shadow-2xl self-start"
          />
        </div>

        <div className=" relative flex-1 flex flex-col  md:bg-[#86a8e7] justify-center p-8">
          <div className="bg-red-60 absolute right-0 top-0">
            <SmallTooltip
              bgColor="black"
              textColor=""
              longText={UserMessages.SIGN_UP_TOOLTIP}
              element={<ShieldAlert />}
              position="top"
            />
          </div>

          <div className="flex mb-1">
            <h2 className="text-xl cursor-pointer font-extrabold text-gray-800 text-center">
              Sign up for{" "}
              <span className="text-primary font-extrabold">ExpertEase</span>
            </h2>
          </div>

          <form  onSubmit={formik.handleSubmit} className="space-y-2 w-full max-w-md mx-auto">
            <div>
              <Label htmlFor="name" className="block text-black font-semibold ">
                Name
              </Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full px-4 py-1 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your name"
              />
               {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.name}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="email"
                className="block text-black font-semibold "
              >
                Email
              </Label>
              <Input
                type="email"
                id="email"
             
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full px-4 py-1 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your email"
              />
               {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>
            <div>
              <Label
                htmlFor="email"
                className="block text-black font-semibold "
              >
                Phone
              </Label>
              <Input
                type="phone"
                id="phone"
                    name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full px-4 py- mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
                placeholder="Enter your number"
              />
               {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.phone}
                </p>
              )}
            </div>

            <div className="md:flex justify-between">
               <PasswordInput  label="Password" id="password" name="password" formik={formik} />
               <PasswordInput  label="Password" id="confirmPassword" name="confirmPassword" formik={formik} />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-1 transition transform hover:scale-105"
            >
              Register
            </button>

            <Button
              // onClick={gooleLogin}
              variant={"google"}
              rounded={"md"}
              type="submit"
              // disabled={loading}
              className="flex justify-between cursor-pointer mt-1 text-white "
            >
              Continue with Google
              <img src={IMAGES.google} width={20} height={20} alt="google" />
              {/* <span > {loading&&<Spinner/>}</span> */}
            </Button>
          </form>
          <p className="text-center text-black mt-2">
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

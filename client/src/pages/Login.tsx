import pattern1 from "../assets/loginpage/pattern1.svg";
import pattern2 from "../assets/loginpage/pattern2.svg";
import { IMAGES } from "../assets/images/images";
import { Link, useNavigate } from "react-router-dom";
import { Label } from "../components/ui/Label";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useFormik } from "formik";
import { userLogin } from "../schemas/user/validations";
import { AuthController } from "../controllers/auth.controller";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeUser = useSelector((state: RootState) => state.auth.user);
  console.log(activeUser)

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: userLogin,
    onSubmit: async (values) => {
      const { email, password } = values;
      // console.log(values);
      try {
        await AuthController.login(email, password, "user", dispatch, navigate);
      } catch (error) {
        console.log("erro", error);
      }
    },
  });

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-[#86a8e7] p-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        <div className=" relative hidden md:flex  flex-col justify-center p-0 bg-indigo-50 w-1/2">
          <img
            src={IMAGES.connections}
            alt="Decoration"
            className="w-full h-full self-end"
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

        <div className="flex-1 flex flex-col  md:bg-[#86a8e7] justify-center p-8">
             <Link className="flex flex-col items-start" to="/">
              {/* <img
                src={IMAGES.ExpertEase_Logo}
                alt=""
                className="w-16 h-12 bg-transparent"
              />{" "} */}
              {/* <p className="font-extrabold text-lg menu-item bg-gradient-to-r from-[#0b45b1] via-[#3b70d3] to-green-600 bg-clip-text text-transparent">
                ExpertEase
              </p> */}
            </Link>
          <div className="flex mb-2">
            <h2 className="text-xl font-extrabold text-gray-800 text-center">
              Sign up for{" "}
             
                 <Link  to="/"className="font-extrabold text-lg menu-item bg-gradient-to-r from-[#0b45b1] via-[#3b70d3] to-green-600 bg-clip-text text-transparent">
                ExpertEase
              </Link>
            </h2>
          </div>

          <form
           onSubmit={formik.handleSubmit}
            className="space-y-3 mt-5 w-full max-w-md mx-auto"
          >
            <div>
              <Label
                htmlFor="email"
                className="block text-black py-2 font-semibold "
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
                className={`w-full px-4 py-1 border text-black font-bold  ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500"
                    : "border-gray-300"
                }  rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition`}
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
                htmlFor="password"
                className="block text-black py-2 font-semibold "
              >
                Password
              </Label>
              <Input
                type="password"
                id="password"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`w-full px-4 py-1 border ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-500"
                    : "border-gray-300"
                }  text-black font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition`}
                placeholder="Enter your password"
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm mt-1"></p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-white py-6 mt-6 flex justify-center rounded-lg font-semibold border hover:border-black focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-1 transition transform hover:scale-105"
            >
              Login
            </Button>
            <Button
              // onClick={gooleLogin}
              variant={"google"}
              rounded={"md"}
              type="button"
              // disabled={loading}
              className="flex justify-between mt-5 text-white "
            >
              Continue with Google
              <img src={IMAGES.google} width={20} height={20} alt="google" />
              {/* <span > {loading&&<Spinner/>}</span> */}
            </Button>
          </form>
          <p className="text-center text-gray-600 mt-6 ">
            Create New Account{" "}
            <Link
              to="/register"
              className="text-indigo-700 font-semibold hover:text-black transition"
            >
              Sign Up
            </Link>
            <span> here</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

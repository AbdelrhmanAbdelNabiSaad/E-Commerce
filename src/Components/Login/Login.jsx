import { useFormik, validateYupSchema } from "formik";
import style from "./Login.module.css";
import * as yup from "yup";
import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUserLogin } = useContext(AuthContext);
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Please enter eamil valid")
      .required("This input is required"),
    password: yup
      .string()
      .matches(
        /^[A-Z][a-z0-9]{5,10}$/,
        "Password must be one letter uppercase and from 5 to 10 letters lowercasae or digit",
      )
      .required("This input is required"),
  });

  function handleSubmit(values) {
    setIsLoading(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then((res) => {
        if (res.data.message === "success") {
          localStorage.setItem("userToken", res.data.token);
          setUserLogin(res.data.token);
          navigate("/");
        }
        setIsLoading(false);
      })
      .catch((apiError) => {
        setError(apiError?.response?.data?.message);
        setIsLoading(false);
      });
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: handleSubmit,
    validationSchema: validationSchema,
  });

  return (
    <>
      <div className="max-w-5xl bg-white mx-auto py-6 px-6">
        <h2 className="text-3xl mb-6 font-bold text-green-500 text-center">
          Welcome Back
        </h2>

        {error && (
          <div
            className="p-4 mb-4 text-sm text-red-900 rounded-base bg-red-100"
            role="alert"
          >
            {error}
          </div>
        )}
        <form action="#" onSubmit={formik.handleSubmit}>
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="text"
              name="email"
              id="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-b-[#DDD] border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-b-green-500 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="email"
              className="absolute text-sm text-[#777] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-green-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your Email Address *
            </label>
            {formik.errors.email && formik.touched.email && (
              <div
                className="p-4 mb-4 text-sm text-red-900 rounded-base bg-red-100"
                role="alert"
              >
                {formik.errors.email}
              </div>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              name="password"
              id="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-b-[#DDD] border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-b-green-500 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="password"
              className="absolute text-sm text-[#777] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-green-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your Password *
            </label>
            {formik.errors.password && formik.touched.password && (
              <div
                className="p-4 mb-4 text-sm text-red-900 rounded-base bg-red-100"
                role="alert"
              >
                {formik.errors.password}
              </div>
            )}
          </div>
          <button
            type="submit"
            className="text-white bg-green-500 py-2.5 px-7 box-border border-transparent duration-300 font-medium text-lg rounded-xl outline-none hover:bg-green-700 hover:shadow-lg hover:cursor-pointer"
          >
            {isloading ? <>Loading...</> : <>Submit</>}
          </button>
        </form>
      </div>
    </>
  );
}

import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { baseUrl } from "../../../constant/conastant";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {useState } from "react";

export default function ResetPassword() {
  document.title = "Reset Password";
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const userSchema = Yup.object().shape({
    email: Yup.string()
      .email("Please enter valid email")
      .required("The input is required"),
    newPassword: Yup.string()
      .required("The input is required")
      .matches(/^[A-Z][A-Za-z0-9!@#$%^&*]{5}/, "Please enter valid password"),
  });
  const handleResetPassword = async (values) => {
    const loadingToster = toast.loading("Waiting...");
    setLoading(true);
    try {
      const { data } = await axios.put(
        `${baseUrl}/api/v1/auth/resetPassword`,
        values
      );
      if (data.statusMsg == "success") {
        toast.success(data.message);
      }
      if (data.statusMsg == "fail") {
        toast.success(data.message);
      }
      toast.dismiss(loadingToster);
      setLoading(false);
      navigate("/home");
    } catch (errors) {
      console.log("errors :", errors);
    }
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    onSubmit: handleResetPassword,
    validationSchema: userSchema,
  });

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <form
        onSubmit={formik.handleSubmit}
        className="container mx-auto p-5 pt-36"
      >
        <h1 className="text-3xl mb-5 text-gray-700">
          Reset your account password :
        </h1>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block m-2 text-sm font-medium text-gray-700 dark:text-white"
          >
            email :
          </label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />
          <p className="text-red-600 text-sm ps-2 pt-2">
            {formik.touched.email && formik.errors.email}
          </p>
        </div>
        <div className="mb-5">
          <label
            htmlFor="newPassword"
            className="block m-2 text-sm font-medium text-gray-700 dark:text-white"
          >
            new password :
          </label>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />
          <p className="text-red-600 text-sm ps-2 pt-2">
            {formik.touched.newPassword && formik.errors.newPassword}
          </p>
        </div>
        <div className="flex justify-between">
          {!loading ? (
            <button
              type="submit"
              className=" text-white bg-violet-600 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm w-full transition-all duration-400 sm:w-auto px-5 py-2.5 text-center"
            >
              Reset Password
            </button>
          ) : (
            <button
              type="button"
              className=" text-white bg-violet-600 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm w-full transition-all duration-400 sm:w-auto px-5 py-2.5 text-center"
              disabled
            >
              Reset Password <i className="fa-solid fa-spinner fa-spin"></i>
            </button>
          )}
        </div>
      </form>
    </>
  );
}

import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {  useState } from "react";
import { baseUrl } from "../../../constant/conastant";

export default function VerifyCode() {

    document.title = "Verify Code";


  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleVerifyCode = async (values) => {
    const loadingToster = toast.loading("Waiting...");
    setLoading(true);
    try {
      const { data } = await axios.post(
        `${baseUrl}/api/v1/auth/verifyResetCode`,
        values
      );
      toast.success(data.message);
      toast.dismiss(loadingToster);
      setLoading(false);
      navigate("/resetpassword");
    } catch (errors) {
    console.log('errors :', errors);
      
    }
  };

  const formik = useFormik({
    initialValues: {
      resetCode: "",
    },
    onSubmit: handleVerifyCode,
  });

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <form
        onSubmit={formik.handleSubmit}
        className="container mx-auto p-5 pt-36"
      >
        <h1 className="text-3xl mb-5 text-gray-700">
          Please enter your verification code
        </h1>
        <div className="mb-5">
          <label
            htmlFor="resetCode"
            className="block m-2 text-sm font-medium text-gray-700 dark:text-white"
          >
            resetCode :
          </label>
          <input
            type="text"
            id="resetCode"
            name="resetCode"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />
        </div>
        <div className="flex justify-between">
          {!loading ? (
            <button
              type="submit"
              className=" text-white bg-violet-600 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm w-full transition-all duration-400 sm:w-auto px-5 py-2.5 text-center"
            >
              Verify
            </button>
          ) : (
            <button
              type="button"
              className=" text-white bg-violet-600 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm w-full transition-all duration-400 sm:w-auto px-5 py-2.5 text-center"
              disabled
            >
              verify <i className="fa-solid fa-spinner fa-spin"></i>
            </button>
          )}
        </div>
      </form>
    </>
  );
}

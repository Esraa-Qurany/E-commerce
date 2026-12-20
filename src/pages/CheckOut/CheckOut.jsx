
import { useFormik } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { useContext, useState } from "react";
import { cartContext } from "../../Context/CartContext";

export default function CheckOut() {
  document.title = "Checkout";

  const [loading, setLoading] = useState(false);
  const { CheckOut, cartId } = useContext(cartContext);

  const userSchema = Yup.object().shape({
    details: Yup.string()
      .trim()
      .required("The input is required"),

    phone: Yup.string()
      .required("The input is required")
      .matches(/^01[0125][0-9]{8}$/, "Enter an Egyptian number"),

    city: Yup.string()
      .required("The input is required"),
  });

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },

    validationSchema: userSchema,

    onSubmit: () => handleCheckOut(),
  });

  const handleCheckOut = async () => {
    const loadingToast = toast.loading("Waiting...");

    try {
      setLoading(true);

      const data = await CheckOut(
        cartId,
        "http://localhost:5173",
        formik.values
      );

      if (data?.status === "success" && data?.session?.url) {
        window.location.href = data.session.url;
      } else {
        toast.error(data?.message || "Checkout failed");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again.");

    } finally {
      setLoading(false);
      toast.dismiss(loadingToast);
    }
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <form
        onSubmit={formik.handleSubmit}
        className="container mx-auto p-5 pt-36"
      >
        <h1 className="text-3xl mb-5 text-gray-700">
          Checkout Now :
        </h1>

        {/* Details */}
        <div className="mb-5">
          <label htmlFor="details" className="block m-2 text-sm font-medium text-gray-700">
            Details :
          </label>

          <input
            type="text"
            id="details"
            name="details"
            value={formik.values.details}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />

          <p className="text-red-600 text-sm ps-2 pt-2">
            {formik.touched.details && formik.errors.details}
          </p>
        </div>

        {/* Phone */}
        <div className="mb-5">
          <label htmlFor="phone" className="block m-2 text-sm font-medium text-gray-700">
            Phone :
          </label>

          <input
            type="text"
            id="phone"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />

          <p className="text-red-600 text-sm ps-2 pt-2">
            {formik.touched.phone && formik.errors.phone}
          </p>
        </div>

        {/* City */}
        <div className="mb-5">
          <label htmlFor="city" className="block m-2 text-sm font-medium text-gray-700">
            City :
          </label>

          <input
            type="text"
            id="city"
            name="city"
            value={formik.values.city}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          />

          <p className="text-red-600 text-sm ps-2 pt-2">
            {formik.touched.city && formik.errors.city}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="text-white bg-violet-600 hover:bg-violet-700 rounded-lg text-sm px-5 py-2.5 disabled:opacity-50"
        >
          {loading ? (
            <>
              Pay <i className="fa-solid fa-spinner fa-spin"></i>
            </>
          ) : (
            "Pay"
          )}
        </button>
      </form>
    </>
  );
}

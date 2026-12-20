
import { useEffect, useState } from "react";
import { baseUrl } from "../../constant/conastant";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export default function Orders() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);

  async function getAllOrders() {
    document.title = "All Orders";

    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { id: userId } = jwtDecode(token);

      const { data } = await axios.get(
        `${baseUrl}/api/v1/orders/user/${userId}`,
        {
          headers: {
            token: token,
          },
        }
      );

      setOrders(data);
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllOrders();
  }, []);

  return (
    <div className="container mx-auto pt-20">
      <div className="bg-violet-50 rounded-md p-10">

        <h3 className="text-3xl font-medium text-center pt-2">
          Your Orders
        </h3>

        {loading ? (
          <h2 className="text-2xl py-4 font-medium">
            Loading...
          </h2>
        ) : orders.length === 0 ? (
          <h2 className="text-2xl py-4 text-center">
            You dont have any orders yet.
          </h2>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="py-4 border-b">
              <div className="flex flex-col md:flex-row justify-between gap-3 font-medium items-center border-b border-dashed py-3">
                <p>Name: {order?.user?.name}</p>
                <p>Phone: {order?.user?.phone}</p>
                <p>City: {order?.shippingAddress?.city}</p>
              </div>
              {order?.cartItems?.map((item) => (
                <div
                  className="flex flex-col gap-10 md:flex-row items-center"
                  key={item?._id}
                >
                  <img
                    className="p-2 w-96 md:w-48"
                    src={item?.product?.imageCover}
                    alt={item?.product?.title}
                  />

                  <div className="font-medium text-center md:text-left">
                    <h3 className="text-xl py-2">
                      {item?.product?.title}
                    </h3>

                    <p>{item?.price} EGP</p>

                    <p className="py-2">
                      Number of products:{" "}
                      <span className="text-violet-500">
                        {item?.count}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
              <p className="text-center font-semibold text-xl py-3">
                Total order price:{" "}
                <span className="text-violet-500">
                  {order?.totalOrderPrice} EGP
                </span>
              </p>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

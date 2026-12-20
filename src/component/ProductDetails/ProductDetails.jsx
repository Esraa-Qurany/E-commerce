import axios from "axios";
import {
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";

import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { baseUrl } from "../../constant/conastant";
import { cartContext } from "../../Context/CartContext";

import {
  wishlistActionsContext,
  subscribeToProduct,
  isProductInWishlist,
} from "../../Context/WishlistContext";

import ProductDetailsSkeleton from "./ProductDetailsSkeleton";

export default function ProductDetails() {
  const { productId } = useParams();

  const { addToCart, setCart } = useContext(cartContext);

  const { addToWishlist, deleteWishlistItem, getWishlistItem } = useContext(
    wishlistActionsContext,
  );

  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);

  const subscribe = useCallback(
    (callback) => subscribeToProduct(productId, callback),
    [productId],
  );

  const getSnapshot = useCallback(
    () => isProductInWishlist(productId),
    [productId],
  );

  const redHeart = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  async function getProductDetails() {
    setLoading(true);

    try {
      const { data } = await axios.get(
        `${baseUrl}/api/v1/products/${productId}`,
      );

      setProductData(data.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  }

  async function addProduct(id) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await addToCart(id);

      if (data?.status === "success") {
        setCart(data);
        toast.success(data?.message);
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product");
    } finally {
      toast.dismiss(loadingToast);
    }
  }

  async function addWishlist(id) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await addToWishlist(id);

      if (data?.status === "success") {
        await getWishlistItem();
        toast.success(data?.message || "Added to wishlist");
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add to wishlist");
    } finally {
      toast.dismiss(loadingToast);
    }
  }

  async function deleteItem(id) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await deleteWishlistItem(id);

      if (data?.status === "success") {
        await getWishlistItem();
        toast.success(data?.message || "Removed from wishlist");
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to remove product");
    } finally {
      toast.dismiss(loadingToast);
    }
  }

  useEffect(() => {
    getProductDetails();
  }, [productId]);

  return (
    <div className="container mx-auto">
      {loading ? (
        <ProductDetailsSkeleton />
      ) : productData ? (
        <div className="flex flex-col justify-around md:gap-10 items-center md:flex-row pt-28 px-5 md:px-0">
          <div className=" border py-5 px-14 rounded-xl">
            <Swiper
              effect="cards"
              grabCursor={true}
              modules={[EffectCards]}
              className="mySwiper w-80 ms-0 "
            >
              {productData?.images?.map((img) => (
                <SwiperSlide key={img}>
                  <img src={img} alt={productData?.title} className="w-full" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="">
            <h3 className="py-4 text-4xl font-medium">{productData?.title}</h3>
            <div className="flex flex-col justify-between gap-2 py-4">
              <h3 className="font-semibold">Description</h3>
              <p>{productData?.description}</p>
              <div className="font-semibold">
                <span className="text-yellow-400 px-1">
                  <i className="fa-solid fa-star"></i>
                </span>
                {productData?.ratingsAverage}
              </div>
              <div className="flex justify-between font-semibold bg-violet-50 py-2 px-5 rounded-md ">
                <h3>Price: </h3>
              <p >
                {productData?.price} EGP
              </p>
              </div>
            </div>
            <div className="flex items-center gap-5 text-3xl">
              <button
                onClick={() => addProduct(productData._id)}
                type="button"
                className="w-full focus:outline-none text-white border border-violet-700 bg-violet-600 hover:bg-violet-700 rounded-md text-sm px-5 py-2.5 transition-all duration-500"
              >
                <i className="fa-solid fa-cart-shopping"></i> Add to Cart
              </button>

              {redHeart ? (
                <button
                  onClick={() => deleteItem(productData._id)}
                  type="button"
                  className="w-full text-red-600 focus:outline-none border border-red-600 bg-red-50 rounded-md text-sm px-5 py-2.5"
                >
                  <i className="fa-solid fa-heart"></i> In a wishlist
                </button>
              ) : (
                <button
                  onClick={() => addWishlist(productData._id)}
                  type="button"
                  className="w-full text-violet-700  focus:outline-none border border-violet-700 hover:bg-red-50 hover:text-red-600 hover:border-red-600 rounded-md text-sm px-5 py-2.5 transition-all duration-500"
                >
                  <i className="fa-solid fa-heart"></i> Add to wishlist
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center pt-32">Product not found.</p>
      )}
    </div>
  );
}

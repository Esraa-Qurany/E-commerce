import { useContext } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { cartContext } from "../../Context/CartContext";
import { wishlistActionsContext } from "../../Context/WishlistContext";
import WishlistHeart from "../WishListHeart/WishListHeart";

export default function ProductCard({ productData }) {
  const { addToCart, setCart } = useContext(cartContext);
  const { addToWishlist, deleteWishlistItem, getWishlistItem } = useContext(
    wishlistActionsContext,
  );

  // Add product to cart
  async function addProduct(productId) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await addToCart(productId);

      if (data?.status === "success") {
        setCart(data);
        toast.success(data?.message);
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product to cart");
    } finally {
      toast.dismiss(loadingToast);
    }
  }

  // Add product to wishlist
  async function addWishlist(productId) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await addToWishlist(productId);

      if (data?.status === "success") {
        await getWishlistItem();
        toast.success(data?.message || "Added to wishlist");
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product to wishlist");
    } finally {
      toast.dismiss(loadingToast);
    }
  }

  // Delete product from wishlist
  async function deleteItem(productId) {
    const loadingToast = toast.loading("Waiting...");

    try {
      const data = await deleteWishlistItem(productId);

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

  return (
    <div className=" relative group overflow-hidden p-4 rounded-xl border hover:shadow-lg hover:shadow-vbg transition-all duration-200">
      <div className="aspect-square">
        <img
          src={productData?.imageCover}
          alt={productData?.title}
          className="w-full h-full object-cover"
        />
      </div>

      <h2 className=" text-violet-500">{productData?.category?.name}</h2>

      <h3 className="font-medium line-clamp-1">{productData?.title}</h3>

      <div className="flex justify-between py-3">
        <p>{productData?.price} EGP</p>

        <div>
          <span className="text-yellow-400 px-1">
            <i className="fa-solid fa-star"></i>
          </span>
          {productData?.ratingsAverage}
        </div>
      </div>

      <div className="text-center text-2xl pt-5">
        <button
          onClick={() => addProduct(productData?._id)}
          type="button"
          className="w-3/4 focus:outline-none text-white bg-violet-600 hover:bg-violet-800 rounded-md text-sm px-5 py-2.5  left-2 transition-all duration-500"
        >
          + Add
        </button>
      </div>
        <div className="text-lg absolute top-5 right-2">
          <WishlistHeart
            productId={productData?._id}
            onAdd={addWishlist}
            onDelete={deleteItem}
          />
          <Link to={`/product/${productData?._id}`}>
            <div className="bg-violet-50 rounded-full py-1 px-2 mt-2 text-violet-950">
              <i className="fa-regular fa-eye"></i>
            </div>
          </Link>
        </div>
    </div>
  );
}

ProductCard.propTypes = {
  productData: PropTypes.shape({
    _id: PropTypes.string,
    imageCover: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.number,
    ratingsAverage: PropTypes.number,
    category: PropTypes.shape({
      name: PropTypes.string,
    }),
  }).isRequired,
};

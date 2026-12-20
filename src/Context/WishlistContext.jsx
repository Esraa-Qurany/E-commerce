
import axios from "axios";
import {
  createContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import PropTypes from "prop-types";
import { baseUrl } from "../constant/conastant";

export const wishlistActionsContext = createContext();
export const wishlistDataContext = createContext();

// External store for individual product hearts
let wishlistIds = new Set();
const listeners = new Map();

function subscribeToProduct(productId, callback) {
  if (!listeners.has(productId)) {
    listeners.set(productId, new Set());
  }

  listeners.get(productId).add(callback);

  return () => {
    listeners.get(productId)?.delete(callback);

    if (listeners.get(productId)?.size === 0) {
      listeners.delete(productId);
    }
  };
}

function isProductInWishlist(productId) {
  return wishlistIds.has(productId);
}

function updateWishlistStore(products) {
  const newIds = new Set(products.map((item) => item._id));

  const allIds = new Set([...wishlistIds, ...newIds]);

  const changedIds = [];

  allIds.forEach((id) => {
    if (wishlistIds.has(id) !== newIds.has(id)) {
      changedIds.push(id);
    }
  });

  wishlistIds = newIds;

  changedIds.forEach((id) => {
    listeners.get(id)?.forEach((callback) => callback());
  });
}

export {
  subscribeToProduct,
  isProductInWishlist,
};

export default function WishlistContextProvider({ children }) {
  const [wishlist, setWishlist] = useState(null);

  const getWishlistItem = useCallback(async () => {
    try {
      const { data } = await axios.get(
        `${baseUrl}/api/v1/wishlist`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      setWishlist(data);

      updateWishlistStore(
        Array.isArray(data?.data) ? data.data : []
      );

      return data;
    } catch (error) {
      console.log(error);
      return null;
    }
  }, []);

  const addToWishlist = useCallback(async (productId) => {
    try {
      const { data } = await axios.post(
        `${baseUrl}/api/v1/wishlist`,
        { productId },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      return data;
    } catch (error) {
      console.log(error);
      return null;
    }
  }, []);

  const deleteWishlistItem = useCallback(async (productId) => {
    try {
      const { data } = await axios.delete(
        `${baseUrl}/api/v1/wishlist/${productId}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      return data;
    } catch (error) {
      console.log(error);
      return null;
    }
  }, []);

  // Load wishlist when provider mounts
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getWishlistItem();
    }
  }, [getWishlistItem]);

  const actionsValue = useMemo(
    () => ({
      addToWishlist,
      deleteWishlistItem,
      getWishlistItem,
    }),
    [addToWishlist, deleteWishlistItem, getWishlistItem]
  );

  return (
    <wishlistActionsContext.Provider value={actionsValue}>
      <wishlistDataContext.Provider value={wishlist}>
        {children}
      </wishlistDataContext.Provider>
    </wishlistActionsContext.Provider>
  );
}

WishlistContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
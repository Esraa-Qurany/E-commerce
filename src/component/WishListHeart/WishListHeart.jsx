
import { memo, useCallback, useSyncExternalStore } from "react";
import PropTypes from "prop-types";
import {
  subscribeToProduct,
  isProductInWishlist,
} from "../../Context/WishlistContext";

function WishlistHeart({ productId, onAdd, onDelete }) {

  const subscribe = useCallback(
    (callback) => subscribeToProduct(productId, callback),
    [productId]
  );

  const getSnapshot = useCallback(
    () => isProductInWishlist(productId),
    [productId]
  );

  const isWishlisted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );

  return (
    <div className="bg-violet-50 rounded-full py-1 px-2 ">
      <button
      type="button"
      onClick={() =>
        isWishlisted
          ? onDelete(productId)
          : onAdd(productId)
      }
      className={isWishlisted ? "text-red-600" : "text-violet-950"}
    >
      <i className="fa-solid fa-heart"></i>
    </button>
    </div>
  );
}
WishlistHeart.propTypes = {
  productId: PropTypes.string.isRequired,
  onAdd: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
export default memo(WishlistHeart);

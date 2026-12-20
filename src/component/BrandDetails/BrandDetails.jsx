import axios from "axios";
import { Modal } from "flowbite-react";
import { useEffect, useState } from "react";
import { baseUrl } from "../../constant/conastant";
import PropTypes from "prop-types";
import ProductSkeleton from "../productCard/ProductSkeleton";
import ProductCard from "../productCard/ProductCard";

export function BrandDetails({ openModal, setOpenModal, brandId }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function getBrandProducts() {
      try {
        setLoading(true);
        setError("");
        setProducts([]);

        const { data } = await axios.get(`${baseUrl}/api/v1/products`);

        const filteredProducts = data.data.filter(
          (product) => product.brand?._id === brandId,
        );

        if (!ignore) {
          setProducts(filteredProducts);
        }
      } catch (err) {
        if (!ignore) {
          console.log(err);
          setError("Something went wrong. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    if (openModal && brandId) {
      getBrandProducts();
    }

    return () => {
      ignore = true;
    };
  }, [openModal, brandId]);

  return (
    <Modal show={openModal} onClose={() => setOpenModal(false)}>
      <Modal.Header>Brand Products</Modal.Header>

      <Modal.Body>
        <div className=" w-3/4 m-auto flex flex-col gap-4">
          {loading ? (
            Array.from({ length: 4 }, (_, i) => <ProductSkeleton key={i} />)
          ) : error ? (
            <p className="col-span-full text-center text-red-500">{error}</p>
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product._id} productData={product} />
            ))
          ) : (
            <div className="text-center">
              <h6>No Products Found</h6>
              <p className="mb-10 text-center text-gray-500">
                No products match your current filters.
              </p>
              <a
                href="/products"
                className=" text-white bg-violet-600 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm w-full transition-all duration-400 sm:w-auto px-5 py-2.5 text-center"
              >
                View All Products
              </a>
            </div>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
}
BrandDetails.propTypes = {
  openModal: PropTypes.bool.isRequired,
  setOpenModal: PropTypes.func.isRequired,
  brandId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

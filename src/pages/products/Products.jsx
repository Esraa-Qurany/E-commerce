import axios from "axios";
import { baseUrl } from "../../constant/conastant";
import ProductCard from "../../component/productCard/ProductCard";
import { useEffect, useState } from "react";
import ProductSkeleton from "../../component/productCard/ProductSkeleton";

export default function Products() {
  document.title = "Products";

  const [allProductData, setAllProductData] = useState([]);
  const [search, setSearch] = useState(" ");
  const [loading, setLoading] = useState(false);
  async function getAllProduct() {
    setLoading(true);
    try {
      const { data } = await axios.get(`${baseUrl}/api/v1/products`);
      setAllProductData(data.data);
      setLoading(false);
      return data;
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }
  useEffect(() => {
    getAllProduct();
  }, []);
  return (
    <div className="container mx-auto">
      <div className="pt-32 flex items-start pl-5 md:pl-0">
        <div className="h-8 w-1.5 bg-gradient-to-b mr-2 from-violet-300 to-violet-800 rounded-full"></div>

        <h2 className="text-3xl">Shop By Product</h2>
      </div>
      <div className=" pt-10 pb-20 px-5 md:px-0">
        <input
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-violet-600 focus:border-violet-600 focus:shadow-sm focus:shadow-violet-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-violet-600 dark:focus:border-violet-600"
          placeholder="search..."
        />
      </div>
      <div className="p-2 grid md:grid-cols-2 lg:grid-cols-5 gap-5">
        {loading
          ? Array.from({ length: 20 }, (_, i) => <ProductSkeleton key={i} />)
          : allProductData
              .filter((productData) => {
                return productData?.title.includes(search);
              })
              .map((productData) => (
                <ProductCard key={productData._id} productData={productData} />
              ))}
      </div>
    </div>
  );
}

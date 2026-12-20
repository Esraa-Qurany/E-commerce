
import PropTypes from "prop-types";

export default function BrandsCard({ brandData, setBrandId }) {
  return (
    <div
      onClick={() => setBrandId(brandData._id)}
      className="p-5 pb-10 border relative group rounded-xl cursor-pointer hover:shadow-[1px_1px_5px_0px] hover:shadow-violet-200 transition-all duration-200"
    >
      <div className=" bg-violet-50 p-5 rounded-xl ">
        <img
          src={brandData?.image}
          alt={brandData?.name}
          className="w-full h-full rounded-xl object-contain md:group-hover:scale-110 group-hover:scale-105 transition-all duration-400"
        />
      </div>

      <h1 className="text-md font-semibold pt-2 text-center group-hover:text-violet-500  ">
        {brandData?.name}
      </h1>
      <div className="flex items-center gap-2 text-sm absolute md:left-9 left-36 text-transparent group-hover:text-violet-500 transition-all duration-500">
        <p>View Products</p>
      <i className="fa-solid fa-arrow-right-long"></i>
      </div>
    </div>
  );
}

BrandsCard.propTypes = {
  brandData: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string,
    image: PropTypes.string,
  }).isRequired,

  setBrandId: PropTypes.func.isRequired,
};


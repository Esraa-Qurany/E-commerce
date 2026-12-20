import PropTypes from "prop-types";

export default function CategoryCard({ categoryData }) {
  return (
    <div className="p-5 pb-10 border relative group rounded-xl cursor-pointer hover:shadow-[1px_1px_5px_0px] hover:shadow-violet-200 transition-all duration-200">
      <div className=" overflow-hidden rounded-lg aspect-square">
        <img
          src={categoryData?.image}
          alt={categoryData?.name}
          className="w-full h-full rounded-xl object-cover group-hover:scale-110 transition-all duration-500"
        />
      </div>

      <h1 className="text-md font-semibold pt-2 text-center group-hover:text-violet-500  ">
        {categoryData?.name}
      </h1>
    </div>
  );
}

CategoryCard.propTypes = {
  categoryData: PropTypes.shape({
    image: PropTypes.string,
    name: PropTypes.string,
  }).isRequired,
};

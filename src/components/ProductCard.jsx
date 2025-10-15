const ProductCard = ({ product }) => {
    const stars = Math.round(product.rating.rate);

    return (
        <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-md p-5 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center">
            <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain mb-4"
            />
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">
                {product.title}
            </h3>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">
                ${product.price}
            </p>

            <p className="text-yellow-400 text-lg">
                {"★".repeat(stars)}
            </p>

        </div>
    );
};

export default ProductCard;

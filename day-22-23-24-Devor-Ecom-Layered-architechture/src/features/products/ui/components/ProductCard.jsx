
const ProductCard = ({ product, onAddToCart }) => {
  const originalPrice =
    product.discountPercentage > 0
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  const isInStock =
    product.stock > 0 && product.availabilityStatus === "In Stock";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gray-50 p-5">
        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}

        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
          {product.brand || product.category}
        </p>

        <h3 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold text-gray-900">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1 text-sm">
          <span className="text-yellow-500">★</span>
          <span className="font-medium text-gray-700">
            {product.rating?.toFixed(1) || "N/A"}
          </span>
        </div>

        {/* Price */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">
            ${product.price?.toFixed(2)}
          </span>

          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p
          className={`mb-4 text-xs font-medium ${
            isInStock ? "text-green-600" : "text-red-500"
          }`}
        >
          {isInStock ? "● In Stock" : "● Out of Stock"}
        </p>

        {/* Add to Cart - Always at the Bottom */}
        <button
          type="button"
          disabled={!isInStock}
          onClick={() => onAddToCart?.(product)}
          className="mt-auto w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isInStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;


import { ShoppingCart, Star, Heart } from "lucide-react";

const ProductCard = ({ product, onAddToCart }) => {
  const {
    title,
    description,
    category,
    brand,
    price,
    discountPercentage,
    rating,
    stock,
    thumbnail,
    images,
  } = product;

  const image = thumbnail || images?.[0];
  const isInStock = stock > 0;
  const discount = Math.round(discountPercentage || 0);

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-60 items-center justify-center bg-gray-50 p-5">

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-500 shadow-sm transition hover:text-red-500"
          aria-label="Add to wishlist"
        >
          <Heart size={18} />
        </button>

        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="space-y-3 p-4">

        {/* Brand and Category */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {brand || category}
          </span>

          <span className="rounded-md bg-gray-100 px-2 py-1 text-xs capitalize text-gray-500">
            {category}
          </span>
        </div>

        {/* Title and Description */}
        <div>
          <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
            {title}
          </h3>

          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
            {description}
          </p>
        </div>

        {/* Rating and Stock */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-gray-700">
              {Number(rating).toFixed(1)}
            </span>
          </div>

          <span
            className={`text-xs font-medium ${
              isInStock ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {isInStock ? `${stock} in stock` : "Out of stock"}
          </span>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div>
            <p className="text-xl font-bold text-gray-900">
              ${Number(price).toFixed(2)}
            </p>
            {discount > 0 && (
              <p className="text-xs text-gray-400">
                {discount}% discount
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={!isInStock}
            onClick={() => onAddToCart?.(product)}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <ShoppingCart size={17} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

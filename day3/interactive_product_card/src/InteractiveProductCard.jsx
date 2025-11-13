function InteractiveProductCard() {
  const products = [
    {
      id: 1,
      name: 'Jollof Rice',
      price: '1,500',
      originalPrice: '2,000',
      image: '🍚',
      category: 'Food',
      description: 'Authentic Nigerian jollof rice with chicken and plantains',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      discount: 25
    },
    {
      id: 2,
      name: 'Ankara Fabric',
      price: '5,000',
      originalPrice: '6,500',
      image: '👗',
      category: 'Fashion',
      description: 'Beautiful traditional Ankara fabric, 6 yards',
      rating: 4.6,
      reviews: 89,
      isNew: false,
      discount: 23
    },
    {
      id: 3,
      name: 'Suya Spice Kit',
      price: '1,000',
      originalPrice: '',
      image: '🌶️',
      category: 'Food',
      description: 'Complete suya spice mix with peanut powder',
      rating: 4.9,
      reviews: 203,
      isNew: true,
      discount: 0
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Nigerian Products
          </h1>
          <p className="text-xl text-gray-600">
            Hover over the cards to see interactive effects
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group" // Group for collective hover effects
            >
              {/* Product Card */}
              <div className="
                bg-white 
                rounded-2xl 
                shadow-lg 
                overflow-hidden 
                border border-gray-200
                transition-all 
                duration-500 
                ease-in-out
                hover:shadow-2xl 
                hover:border-green-300
                hover:scale-105
                cursor-pointer
                relative
              ">
                
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="
                    absolute 
                    top-4 
                    left-4 
                    bg-red-500 
                    text-white 
                    text-sm 
                    font-bold 
                    px-3 
                    py-1 
                    rounded-full 
                    z-10
                    transition-transform 
                    duration-300 
                    group-hover:scale-110
                    group-hover:rotate-12
                  ">
                    {product.discount}% OFF
                  </div>
                )}

                {/* New Badge */}
                {product.isNew && (
                  <div className="
                    absolute 
                    top-4 
                    right-4 
                    bg-green-500 
                    text-white 
                    text-sm 
                    font-bold 
                    px-3 
                    py-1 
                    rounded-full 
                    z-10
                    transition-transform 
                    duration-300 
                    group-hover:scale-110
                    group-hover:-rotate-12
                  ">
                    NEW
                  </div>
                )}

                {/* Product Image with Zoom Effect */}
                <div className="
                  relative 
                  h-64 
                  bg-gradient-to-br 
                  from-green-100 
                  to-green-200 
                  overflow-hidden
                ">
                  <div className="
                    w-full 
                    h-full 
                    flex 
                    items-center 
                    justify-center 
                    text-7xl
                    transition-transform 
                    duration-700 
                    ease-in-out
                    group-hover:scale-125
                    group-hover:rotate-6
                  ">
                    {product.image}
                  </div>
                  
                  {/* Overlay on Hover */}
                  <div className="
                    absolute 
                    inset-0 
                    bg-black 
                    bg-opacity-0 
                    flex 
                    items-center 
                    justify-center
                    transition-all 
                    duration-300 
                    group-hover:bg-opacity-20
                  ">
                    <button className="
                      opacity-0 
                      transform 
                      translate-y-4
                      bg-white 
                      text-green-600 
                      px-6 
                      py-3 
                      rounded-full 
                      font-semibold
                      shadow-lg
                      transition-all 
                      duration-500 
                      group-hover:opacity-100 
                      group-hover:translate-y-0
                      hover:bg-green-600 
                      hover:text-white
                      focus:outline-none 
                      focus:ring-4 
                      focus:ring-green-500 
                      focus:ring-opacity-50
                    ">
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  {/* Category */}
                  <div className="
                    text-sm 
                    text-green-600 
                    font-semibold 
                    uppercase 
                    tracking-wide 
                    mb-2
                    transition-colors 
                    duration-300 
                    group-hover:text-green-700
                  ">
                    {product.category}
                  </div>

                  {/* Product Name with Color Change */}
                  <h3 className="
                    text-xl 
                    font-bold 
                    text-gray-900 
                    mb-2
                    transition-colors 
                    duration-300 
                    group-hover:text-green-600
                    line-clamp-1
                  ">
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="
                    text-gray-600 
                    text-sm 
                    mb-4 
                    line-clamp-2
                    transition-colors 
                    duration-300 
                    group-hover:text-gray-700
                  ">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Price Section */}
                  <div className="flex items-baseline justify-between mb-6">
                    <div className="flex items-baseline">
                      <span className="text-2xl font-bold text-green-600">
                        ₦{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₦{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button with Multiple States */}
                  <button className="
                    w-full 
                    bg-green-600 
                    text-white 
                    py-4 
                    px-6 
                    rounded-xl 
                    font-semibold 
                    text-lg
                    transition-all 
                    duration-300 
                    ease-in-out
                    hover:bg-green-700 
                    hover:shadow-lg 
                    hover:-translate-y-1
                    active:scale-95 
                    active:bg-green-800
                    focus:outline-none 
                    focus:ring-4 
                    focus:ring-green-500 
                    focus:ring-opacity-50
                    relative 
                    overflow-hidden
                    group/btn
                  ">
                    {/* Button Shine Effect */}
                    <span className="
                      absolute 
                      top-0 
                      left-0 
                      w-full 
                      h-full 
                      bg-white 
                      opacity-0 
                      group-hover/btn:opacity-10
                      transition-opacity 
                      duration-300
                      transform 
                      -translate-x-full 
                      group-hover/btn:translate-x-0
                    "></span>
                    
                    {/* Button Text */}
                    <span className="relative z-10 flex items-center justify-center">
                      <svg 
                        className="w-5 h-5 mr-2 transition-transform duration-300 group-hover/btn:scale-110" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21"/>
                      </svg>
                      Add to Cart
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="text-center mt-12 p-6 bg-white rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            🎯 Interactive Features Demonstrated
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Image zoom & rotate on hover
            </div>
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Text color changes
            </div>
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Button hover & active states
            </div>
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Smooth transitions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveProductCard;
function ResponsiveProductGrid() {
  const products = [
    { 
      id: 1, 
      name: 'Jollof Rice', 
      price: '1,500', 
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop&auto=format', 
      category: 'Food' 
    },
    { 
      id: 2, 
      name: 'Ankara Fabric', 
      price: '5,000', 
      image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=400&h=300&fit=crop&auto=format', 
      category: 'Fashion' 
    },
    { 
      id: 3, 
      name: 'Suya', 
      price: '1,000', 
      image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?w=400&h=300&fit=crop&auto=format', 
      category: 'Food' 
    },
    { 
      id: 4, 
      name: 'Aso-Ebi', 
      price: '15,000', 
      image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400&h=300&fit=crop&auto=format', 
      category: 'Fashion' 
    },
    { 
      id: 5, 
      name: 'Palm Wine', 
      price: '1,200', 
      image: 'https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=400&h=300&fit=crop&auto=format', 
      category: 'Drinks' 
    },
    { 
      id: 6, 
      name: 'Agbada', 
      price: '25,000', 
      image: 'https://images.unsplash.com/photo-1592479668655-f464c4315d38?w=400&h=300&fit=crop&auto=format', 
      category: 'Fashion' 
    },
    { 
      id: 7, 
      name: 'Chin Chin', 
      price: '500', 
      image: 'https://images.unsplash.com/photo-1555507039-7a1c6dacca78?w=400&h=300&fit=crop&auto=format', 
      category: 'Snacks' 
    },
    { 
      id: 8, 
      name: 'Puff Puff', 
      price: '300', 
      image: 'https://images.unsplash.com/photo-1571867424483-cc955e66c6b9?w=400&h=300&fit=crop&auto=format', 
      category: 'Snacks' 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Nigerian Delicacies</h1>
          <p className="text-gray-600 mt-2">Authentic Nigerian products delivered to you</p>
        </div>

        {/* Responsive Product Grid */}
        <div className="
          grid 
          grid-cols-1          /* Mobile: 1 column */
          sm:grid-cols-2       /* Tablet: 2 columns (640px+) */
          lg:grid-cols-3       /* Desktop: 3 columns (1024px+) */
          xl:grid-cols-4       /* Large desktop: 4 columns (1280px+) */
          gap-6                /* Consistent spacing */
        ">
          {products.map(product => (
            <div 
              key={product.id}
              className="
                bg-white 
                rounded-xl 
                shadow-md 
                overflow-hidden 
                border border-gray-200
                transition-all 
                duration-300 
                hover:shadow-lg 
                hover:border-green-200
                hover:scale-105
                group
              "
            >
              {/* Product Image */}
              <div className="h-48 bg-gray-200 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="
                    w-full 
                    h-full 
                    object-cover 
                    transition-transform 
                    duration-500 
                    group-hover:scale-110
                  "
                />
                {/* Loading State */}
                <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-400">Loading...</span>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <span className="
                    bg-green-100 
                    text-green-800 
                    text-xs 
                    font-semibold 
                    px-2 
                    py-1 
                    rounded-full
                    transition-colors 
                    duration-300 
                    group-hover:bg-green-200
                  ">
                    {product.category}
                  </span>
                </div>
                
                {/* Price */}
                <p className="text-2xl font-bold text-green-600 mb-4">
                  ₦{product.price}
                </p>
                
                {/* Add to Cart Button */}
                <button className="
                  w-full 
                  bg-green-600 
                  text-white 
                  py-3 
                  rounded-lg 
                  font-semibold 
                  hover:bg-green-700 
                  transition-all 
                  duration-300
                  hover:shadow-lg
                  hover:-translate-y-0.5
                  active:scale-95
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-green-500 
                  focus:ring-opacity-50
                ">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Grid Info */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            <span className="font-semibold">Grid Layout:</span> 
            <span className="block sm:hidden"> 1 column (Mobile)</span>
            <span className="hidden sm:block md:hidden"> 2 columns (Small Tablet)</span>
            <span className="hidden md:block lg:hidden"> 2 columns (Tablet)</span>
            <span className="hidden lg:block xl:hidden"> 3 columns (Desktop)</span>
            <span className="hidden xl:block"> 4 columns (Large Desktop)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResponsiveProductGrid;
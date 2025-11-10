const NigerianNews = () => {
  const article = {
    category: 'Politics',
    image: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=800&h=500&fit=crop',
    headline: 'Senate Approves New Infrastructure Development Bill for Lagos-Ibadan Corridor',
    excerpt: 'The Nigerian Senate has passed a landmark infrastructure bill aimed at modernizing transportation networks across the Lagos-Ibadan economic corridor. The legislation includes provisions for road expansion, railway modernization, and digital infrastructure upgrades.',
    author: 'Ibrahim Lukman',
    date: 'Nov 10, 2025',
    readTime: '5 min read'
  };

  const categoryColors = {
    Politics: 'bg-green-600 text-white',
    Sports: 'bg-emerald-500 text-white',
    Entertainment: 'bg-yellow-500 text-gray-900'
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
        
        <div className="relative h-56 overflow-hidden">
          <img 
            src={article.image} 
            alt={article.headline}
            className="w-full h-full object-cover"
          />
         
          <div className="absolute top-4 left-4">
            <span className={`${categoryColors[article.category]} px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide`}>
              {article.category}
            </span>
          </div>
        </div>

       
        <div className="p-6">
          
          <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
            {article.headline}
          </h2>

        
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {article.excerpt}
          </p>

        
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-semibold">
                IL
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{article.author}</p>
                <p className="text-xs text-gray-500">{article.date}</p>
              </div>
            </div>

         
            <div className="text-xs text-gray-500 font-medium">
              {article.readTime}
            </div>
          </div>

         
          <div className="mt-5">
            <a 
              href="#" 
              className="inline-flex items-center text-green-600 font-semibold text-sm hover:text-green-700 transition-colors"
            >
              Read More
            </a>
          </div>
        </div>
      </div>

    
      <div className="fixed bottom-8 right-8 bg-white p-4 rounded-lg shadow-lg">
        <p className="text-xs font-semibold text-gray-500 mb-2">Other Categories:</p>
        <div className="flex gap-2">
          <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">Politics</span>
          <span className="bg-emerald-500 text-white px-2 py-1 rounded text-xs">Sports</span>
          <span className="bg-yellow-500 text-gray-900 px-2 py-1 rounded text-xs">Entertainment</span>
        </div>
      </div>
    </div>
  );
};

export default NigerianNews;
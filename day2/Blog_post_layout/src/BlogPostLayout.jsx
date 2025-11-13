function BlogPostLayout() {
  // Sample blog post data
  const blogPost = {
    title: "The Rise of Nigerian Tech: How Startups Are Transforming Africa's Economy",
    author: "Amina Adewale",
    date: "December 15, 2023",
    readTime: "8 min read",
    category: "Technology",
    featuredImage: "🌍", // Using emoji as placeholder
    content: `
      The Nigerian tech ecosystem has experienced unprecedented growth over the past decade, positioning itself as the leading innovation hub in Africa. From Lagos to Abuja, young entrepreneurs are building solutions that address local challenges while competing on a global scale.

      With over 200 million people, Nigeria represents Africa's largest economy and biggest market. This demographic advantage, combined with increasing internet penetration and mobile adoption, has created the perfect storm for technological innovation.

      Nigerian startups have raised over $2 billion in funding since 2020, with fintech companies like Paystack and Flutterwave leading the charge. These success stories have inspired a new generation of founders to tackle problems in healthcare, education, agriculture, and logistics.

      The government's recent initiatives, including the Startup Act and various tech hubs across the country, have further accelerated this growth. However, challenges remain, including infrastructure gaps and regulatory hurdles that need addressing to sustain this momentum.

      As we look to the future, the potential for Nigerian tech to drive economic transformation across Africa has never been brighter. The combination of local talent, global ambition, and increasing investor interest creates a powerful foundation for continued innovation.
    `,
  };

  // Sample related posts
  const relatedPosts = [
    {
      id: 1,
      title: "Lagos Tech Hub: Inside Yaba's Innovation District",
      author: "Chidi Okoro",
      date: "Nov 28, 2023",
      readTime: "5 min read",
      image: "🏢"
    },
    {
      id: 2,
      title: "Nigerian Fintech Revolution: Beyond Digital Payments",
      author: "Fatima Bello",
      date: "Nov 15, 2023",
      readTime: "6 min read",
      image: "💳"
    },
    {
      id: 3,
      title: "How Nigerian Developers Are Shaping Global Tech",
      author: "Emeka Nwosu",
      date: "Oct 30, 2023",
      readTime: "7 min read",
      image: "👨‍💻"
    },
    {
      id: 4,
      title: "The Future of E-commerce in Nigeria: 2024 Trends",
      author: "Bisi Adekunle",
      date: "Oct 18, 2023",
      readTime: "4 min read",
      image: "🛒"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Layout Grid - Responsive columns */}
        <div className="
          grid 
          grid-cols-1          /* Mobile: single column */
          lg:grid-cols-3       /* Desktop: 3 columns (2/3 + 1/3) */
          gap-8                /* Consistent spacing */
        ">
          
          {/* Main Content Area - 2/3 width on desktop */}
          <div className="lg:col-span-2">
            
            {/* Featured Image */}
            <div className="
              w-full 
              h-64 
              md:h-80 
              bg-gradient-to-r 
              from-green-500 
              to-green-700 
              rounded-2xl 
              flex 
              items-center 
              justify-center 
              text-6xl 
              text-white
              mb-8
              shadow-lg
            ">
              {blogPost.featuredImage}
            </div>

            {/* Category Badge */}
            <div className="mb-4">
              <span className="
                inline-block 
                bg-green-100 
                text-green-800 
                text-sm 
                font-semibold 
                px-3 
                py-1 
                rounded-full
              ">
                {blogPost.category}
              </span>
            </div>

            {/* Article Title */}
            <h1 className="
              text-3xl 
              md:text-4xl 
              lg:text-5xl 
              font-bold 
              text-gray-900 
              mb-6 
              leading-tight
            ">
              {blogPost.title}
            </h1>

            {/* Article Metadata */}
            <div className="
              flex 
              flex-wrap 
              items-center 
              gap-4 
              text-gray-600 
              mb-8 
              pb-6 
              border-b 
              border-gray-200
            ">
              {/* Author */}
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {blogPost.author.charAt(0)}
                </div>
                <span className="font-medium">{blogPost.author}</span>
              </div>

              {/* Date */}
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <span>{blogPost.date}</span>
              </div>

              {/* Read Time */}
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>{blogPost.readTime}</span>
              </div>
            </div>

            {/* Article Content */}
            <article className="prose prose-lg max-w-none">
              {blogPost.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="
                  text-gray-700 
                  leading-relaxed 
                  mb-6 
                  text-lg
                ">
                  {paragraph}
                </p>
              ))}
            </article>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {['Technology', 'Startups', 'Nigeria', 'Innovation', 'Africa'].map((tag) => (
                  <span 
                    key={tag}
                    className="
                      bg-gray-100 
                      text-gray-700 
                      text-sm 
                      px-3 
                      py-1 
                      rounded-full 
                      hover:bg-green-100 
                      hover:text-green-800 
                      transition-colors 
                      cursor-pointer
                    "
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - 1/3 width on desktop, full width on mobile */}
          <div className="lg:col-span-1">
            
            {/* Sidebar Container */}
            <div className="
              bg-white 
              rounded-2xl 
              shadow-lg 
              p-6 
              sticky 
              top-8
            ">
              
              {/* Sidebar Header */}
              <h3 className="
                text-xl 
                font-bold 
                text-gray-900 
                mb-6 
                pb-4 
                border-b 
                border-gray-200
              ">
                Related Articles
              </h3>

              {/* Related Posts List */}
              <div className="space-y-6">
                {relatedPosts.map((post) => (
                  <article 
                    key={post.id}
                    className="
                      group 
                      cursor-pointer 
                      pb-4 
                      border-b 
                      border-gray-100 
                      last:border-b-0 
                      last:pb-0
                    "
                  >
                    <div className="flex space-x-4">
                      {/* Post Image */}
                      <div className="
                        flex-shrink-0 
                        w-16 
                        h-16 
                        bg-green-100 
                        rounded-lg 
                        flex 
                        items-center 
                        justify-center 
                        text-2xl 
                        group-hover:bg-green-200 
                        transition-colors
                      ">
                        {post.image}
                      </div>

                      {/* Post Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className="
                          text-base 
                          font-semibold 
                          text-gray-900 
                          group-hover:text-green-600 
                          transition-colors 
                          line-clamp-2 
                          mb-1
                        ">
                          {post.title}
                        </h4>
                        
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.date}</span>
                        </div>
                        
                        <div className="flex items-center space-x-1 text-xs text-gray-400 mt-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                          </svg>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Newsletter Signup */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  Stay Updated
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Get the latest articles on Nigerian tech and innovation.
                </p>
                <div className="flex space-x-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="
                      flex-1 
                      px-3 
                      py-2 
                      border 
                      border-gray-300 
                      rounded-lg 
                      focus:outline-none 
                      focus:ring-2 
                      focus:ring-green-500 
                      focus:border-transparent
                    "
                  />
                  <button className="
                    bg-green-600 
                    hover:bg-green-700 
                    text-white 
                    px-4 
                    py-2 
                    rounded-lg 
                    font-medium 
                    transition-colors
                  ">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogPostLayout;
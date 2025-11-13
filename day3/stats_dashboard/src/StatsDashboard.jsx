import { useState, useEffect } from 'react';

function StatsDashboard() {
  const [stats, setStats] = useState([
    {
      id: 1,
      title: 'Total Sales',
      value: '₦2.5M',
      change: '+12%',
      trend: 'up',
      icon: '💰',
      color: 'blue',
      description: 'Total revenue from all sales',
      period: 'this month'
    },
    {
      id: 2,
      title: 'Orders',
      value: '1,234',
      change: '+8%',
      trend: 'up',
      icon: '📦',
      color: 'green',
      description: 'Total orders processed',
      period: 'this month'
    },
    {
      id: 3,
      title: 'Customers',
      value: '567',
      change: '+23%',
      trend: 'up',
      icon: '👥',
      color: 'purple',
      description: 'Active customer accounts',
      period: 'this month'
    },
    {
      id: 4,
      title: 'Revenue',
      value: '₦4.2M',
      change: '+15%',
      trend: 'up',
      icon: '📈',
      color: 'orange',
      description: 'Net revenue after expenses',
      period: 'this month'
    }
  ]);

  const [animatedValues, setAnimatedValues] = useState({});

  // Simulate value animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues({
        1: '₦2.5M',
        2: '1,234',
        3: '567',
        4: '₦4.2M'
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const getColorClasses = (color, type = 'bg') => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-500',
        light: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-200',
        hover: 'hover:border-blue-300'
      },
      green: {
        bg: 'bg-green-500',
        light: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-200',
        hover: 'hover:border-green-300'
      },
      purple: {
        bg: 'bg-purple-500',
        light: 'bg-purple-100',
        text: 'text-purple-600',
        border: 'border-purple-200',
        hover: 'hover:border-purple-300'
      },
      orange: {
        bg: 'bg-orange-500',
        light: 'bg-orange-100',
        text: 'text-orange-600',
        border: 'border-orange-200',
        hover: 'hover:border-orange-300'
      }
    };

    return colorMap[color]?.[type] || colorMap.blue[type];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Business Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Real-time insights into your Nigerian business performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="
          grid 
          grid-cols-1          /* Mobile: 1 column */
          sm:grid-cols-2       /* Tablet: 2 columns */
          lg:grid-cols-4       /* Desktop: 4 columns */
          gap-6                /* Consistent spacing */
          mb-12
        ">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`
                bg-white 
                rounded-2xl 
                shadow-lg 
                border-2 
                ${getColorClasses(stat.color, 'border')}
                p-6 
                transition-all 
                duration-500 
                ease-in-out
                hover:shadow-2xl 
                hover:-translate-y-2
                ${getColorClasses(stat.color, 'hover')}
                group
                cursor-pointer
                relative
                overflow-hidden
              `}
            >
              
              {/* Background Pattern */}
              <div className={`
                absolute 
                top-0 
                right-0 
                w-32 
                h-32 
                rounded-full 
                ${getColorClasses(stat.color, 'light')} 
                opacity-10 
                -translate-y-16 
                translate-x-16
                transition-all 
                duration-700 
                group-hover:scale-150
                group-hover:opacity-20
              `}></div>

              {/* Card Content */}
              <div className="relative z-10">
                
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  
                  {/* Icon */}
                  <div className={`
                    w-16 
                    h-16 
                    rounded-2xl 
                    ${getColorClasses(stat.color, 'light')} 
                    flex 
                    items-center 
                    justify-center 
                    text-2xl
                    transition-all 
                    duration-500 
                    group-hover:scale-110 
                    group-hover:rotate-12
                    shadow-sm
                  `}>
                    {stat.icon}
                  </div>

                  {/* Trend Indicator */}
                  <div className={`
                    flex 
                    items-center 
                    space-x-1 
                    px-3 
                    py-1 
                    rounded-full 
                    ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                    text-sm 
                    font-semibold
                    transition-all 
                    duration-300 
                    group-hover:scale-105
                  `}>
                    {stat.trend === 'up' ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                      </svg>
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>

                {/* Value with Counting Animation */}
                <div className="mb-2">
                  <div className={`
                    text-3xl 
                    font-bold 
                    text-gray-900 
                    transition-all 
                    duration-500 
                    group-hover:scale-105
                    ${animatedValues[stat.id] ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
                  `}>
                    {animatedValues[stat.id] || '...'}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`
                  text-lg 
                  font-semibold 
                  ${getColorClasses(stat.color, 'text')}
                  mb-2
                  transition-colors 
                  duration-300 
                  group-hover:text-gray-900
                `}>
                  {stat.title}
                </h3>

                {/* Description */}
                <p className="
                  text-gray-600 
                  text-sm 
                  mb-4
                  transition-colors 
                  duration-300 
                  group-hover:text-gray-700
                ">
                  {stat.description}
                </p>

                {/* Period */}
                <div className="flex items-center text-xs text-gray-500">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {stat.period}
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`
                        h-2 
                        rounded-full 
                        ${getColorClasses(stat.color, 'bg')}
                        transition-all 
                        duration-1000 
                        ease-out
                        ${animatedValues[stat.id] ? 'w-full' : 'w-0'}
                      `}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Hover Effect Line */}
              <div className={`
                absolute 
                bottom-0 
                left-0 
                w-0 
                h-1 
                ${getColorClasses(stat.color, 'bg')}
                transition-all 
                duration-500 
                group-hover:w-full
              `}></div>
            </div>
          ))}
        </div>

        {/* Additional Metrics Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Average Order Value */}
            <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-green-300 transition-colors">
              <div className="text-2xl font-bold text-gray-900 mb-2">₦12,450</div>
              <div className="text-gray-600">Average Order Value</div>
              <div className="text-green-600 text-sm font-semibold mt-1">+5% from last month</div>
            </div>

            {/* Conversion Rate */}
            <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-blue-300 transition-colors">
              <div className="text-2xl font-bold text-gray-900 mb-2">3.2%</div>
              <div className="text-gray-600">Conversion Rate</div>
              <div className="text-green-600 text-sm font-semibold mt-1">+0.4% improvement</div>
            </div>

            {/* Customer Satisfaction */}
            <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-purple-300 transition-colors">
              <div className="text-2xl font-bold text-gray-900 mb-2">4.8/5</div>
              <div className="text-gray-600">Customer Satisfaction</div>
              <div className="text-green-600 text-sm font-semibold mt-1">94% positive reviews</div>
            </div>

          </div>
        </div>

        {/* Grid Layout Indicator */}
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 text-sm">
          <div className="text-gray-600 font-semibold mb-2">Current Layout:</div>
          <div className="flex items-center space-x-2 text-xs">
            <span className="block sm:hidden px-2 py-1 bg-green-100 text-green-800 rounded">1 Column</span>
            <span className="hidden sm:block lg:hidden px-2 py-1 bg-blue-100 text-blue-800 rounded">2 Columns</span>
            <span className="hidden lg:block px-2 py-1 bg-purple-100 text-purple-800 rounded">4 Columns</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StatsDashboard;
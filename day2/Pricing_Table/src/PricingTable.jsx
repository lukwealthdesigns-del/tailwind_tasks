function PricingTable() {
  const plans = [
    {
      id: 1,
      name: 'Basic',
      price: '5,000',
      period: 'month',
      description: 'Perfect for small businesses and startups',
      popular: false,
      features: [
        'Up to 5 team members',
        '10GB storage',
        'Basic analytics',
        'Email support',
        'Standard templates',
        'Mobile app access'
      ],
      cta: 'Get Started',
      color: 'gray'
    },
    {
      id: 2,
      name: 'Professional',
      price: '15,000',
      period: 'month',
      description: 'Our most popular plan for growing businesses',
      popular: true,
      features: [
        'Up to 20 team members',
        '100GB storage',
        'Advanced analytics',
        'Priority email & phone support',
        'Custom templates',
        'API access',
        'Advanced security',
        'Dedicated account manager'
      ],
      cta: 'Try Free for 14 Days',
      color: 'green'
    },
    {
      id: 3,
      name: 'Enterprise',
      price: '50,000',
      period: 'month',
      description: 'For large organizations with complex needs',
      popular: false,
      features: [
        'Unlimited team members',
        '1TB storage',
        'Custom analytics dashboard',
        '24/7 dedicated support',
        'White-label solutions',
        'Full API access',
        'Enterprise-grade security',
        'Custom integrations',
        'SLA guarantee',
        'Training & onboarding'
      ],
      cta: 'Contact Sales',
      color: 'blue'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start building amazing projects with our Nigerian-tailored solutions. 
            Scale as you grow with flexible pricing options.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="
          flex 
          flex-col          /* Mobile: stacked cards */
          lg:flex-row       /* Desktop: horizontal layout */
          items-center
          lg:items-end      /* Align cards at bottom on desktop */
          gap-8             /* Consistent spacing */
          max-w-6xl 
          mx-auto
        ">
          
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`
                w-full 
                max-w-md 
                bg-white 
                rounded-2xl 
                shadow-lg 
                overflow-hidden
                transition-all 
                duration-300 
                hover:shadow-xl
                ${plan.popular 
                  ? 'lg:-mt-8 border-4 border-green-500 transform lg:scale-105'  /* Highlighted card */
                  : 'border border-gray-200'
                }
                ${index === 0 ? 'lg:mr-4' : ''}  /* Spacing for first card */
                ${index === 2 ? 'lg:ml-4' : ''}  /* Spacing for last card */
              `}
            >
              
              {/* Popular Badge */}
              {plan.popular && (
                <div className="bg-green-600 text-white text-center py-3">
                  <span className="font-semibold text-sm uppercase tracking-wide">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              {/* Card Content */}
              <div className="p-8">
                
                {/* Plan Name & Description */}
                <div className="text-center mb-6">
                  <h3 className={`
                    text-2xl 
                    font-bold 
                    ${plan.popular ? 'text-green-700' : 'text-gray-900'}
                  `}>
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mt-2 text-sm">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">₦</span>
                    <span className={`
                      text-5xl 
                      font-extrabold 
                      ${plan.popular ? 'text-green-600' : 'text-gray-900'}
                      ml-1
                    `}>
                      {plan.price}
                    </span>
                    <span className="text-gray-600 text-lg ml-2">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg 
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          plan.popular ? 'text-green-500' : 'text-gray-400'
                        }`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth="2" 
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 ml-3">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`
                  w-full 
                  py-4 
                  px-6 
                  rounded-lg 
                  font-semibold 
                  text-lg 
                  transition-all 
                  duration-200
                  focus:outline-none 
                  focus:ring-4 
                  focus:ring-opacity-50
                  ${plan.popular 
                    ? 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border-2 border-gray-300 focus:ring-gray-400'
                  }
                `}>
                  {plan.cta}
                </button>
              </div>

              {/* Footer Note */}
              <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
                <p className="text-center text-sm text-gray-600">
                  {plan.popular ? '14-day free trial included' : 'No credit card required'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-6 text-sm text-gray-600">
            <span className="flex items-center">
              <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
              </svg>
              Cancel anytime
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
              </svg>
              Secure payment
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
              </svg>
              Nigerian Naira billing
            </span>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I switch plans later?</h4>
              <p className="text-gray-600 text-sm">Yes, you can upgrade or downgrade your plan at any time.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer discounts?</h4>
              <p className="text-gray-600 text-sm">We offer special pricing for NGOs, students, and annual subscriptions.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is there a setup fee?</h4>
              <p className="text-gray-600 text-sm">No setup fees for any of our plans. What you see is what you pay.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Local payment methods?</h4>
              <p className="text-gray-600 text-sm">We accept all major Nigerian payment methods including bank transfer.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PricingTable;
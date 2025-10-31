import React from 'react';

const CTASection = () => {
  return <section className="relative w-full py-20 md:py-32 bg-black overflow-hidden">
      
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1517051268532-3f2d9d690336?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        </div>
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Get your smart watch now
        </h2>
        <p className="text-gray-300 text-base md:text-xl">
          Get a 3% cashback, only for Pre-order
        </p>
        <div>
          <button className="bg-lime-400 text-black px-10 md:px-12 py-4 md:py-5 rounded-lg font-bold text-lg md:text-xl hover:bg-lime-500 transition-colors">
            Pre-Order Now
          </button>
        </div>
      </div>
    </section>;
};

export default CTASection;
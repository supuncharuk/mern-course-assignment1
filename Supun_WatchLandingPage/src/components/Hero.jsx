import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full bg-black pt-20 md:pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8 md:mb-10">
          <p className="text-lime-400 text-sm sm:text-base font-medium tracking-wider uppercase">
            Smart Watch
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight">
            STORM PRO
          </h1>
        </div>
      </div>
      
      <div className="relative w-full overflow-hidden">

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full blur-3xl"></div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000&auto=format&fit=crop"
          alt="Collection of luxury watches"
          className="w-full h-[50vh] md:h-[62vh] object-cover"
          loading="eager"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';

const ProductsSection = () => {
  const products = [
    {
      name: 'Alpine Loop',
      price: '$1.900',
      description:
        'Customized for your best performance, this cutting edge Storm Connected Watch pushes the boundaries of technology',
      color: 'silver',
      image:
        'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Ocean Band',
      price: '$1.999',
      description:
        'A new dimension in watchmaking, this cutting edge Storm Connected Watch pushes the boundaries of technology.',
      color: 'blue',
      featured: true,
      image:
        'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Heritage Classic',
      price: '$2.075',
      description:
        'Opening an exciting new dimension in digital watchmaking, this advanced Storm Connected Watch is as luxurious as ever.',
      color: 'brown',
      image:
        'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=900&auto=format&fit=crop',
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-end mb-10 md:mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Designed for Versatility &nbsp;
              <br className="hidden md:block" />
              performance and
            </h2>
          </div>
          <div>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
              Find strength in numbers. Making progress as an athlete requires
              accurate data and insights. Updates to the Workout app like new
              metrics and views give you all the information you need to be and
              beat your best.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {products.map((product, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 sm:mb-6 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={`${product.name} band`}
                  className="w-full max-w-[12rem] sm:max-w-[14rem] md:max-w-[16rem] aspect-square object-cover rounded-3xl shadow-2xl border border-gray-800"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
                {product.name}
              </h3>
              <div className="text-lime-400 text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
                {product.price}
              </div>
              <p className="text-gray-400 text-sm sm:text-base max-w-xs mx-auto leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
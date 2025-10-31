import React from 'react';
import { CheckCircleIcon } from 'lucide-react';

const DeliverySection = () => {
  const bullets = [
    'Starts shipping October 2022',
    'Pick up your items easily and safely.',
    'Get 3% Daily Cash back. All up front.',
    'Cancel anytime, money back',
    'Be the first with a Storm Watch',
  ];
  return (
    <section className="w-full py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              The last delivery you
              <br />
              need to stay home for.
            </h2>
            
            <div className="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=300&auto=format&fit=crop"
                alt="Storm Watch Pro"
                className="w-24 h-16 object-cover rounded-md border border-gray-800"
                loading="lazy"
              />
              <div>
                <p className="font-semibold">
                  Storm Watch - The first smart watch
                </p>
                <p className="text-gray-400 text-sm">
                  Worry free parcel deliveries.
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              {bullets.map((text, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircleIcon
                    className="text-lime-400 flex-shrink-0 mt-1"
                    size={22}
                  />
                  <p className="text-gray-300 text-base md:text-lg">{text}</p>
                </div>
              ))}
            </div>
            <button className="bg-lime-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-lime-500 transition-colors mt-2 w-full sm:w-auto">
              Pre-order Storm Watch - $1900
            </button>
          </div>
          
          <div className="relative h-[26rem] sm:h-[30rem] md:h-[34rem] mt-10 md:mt-0">
            <div className="absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_60%)]"></div>
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
              alt="Storm Watch Pro - Front View"
              className="absolute right-2 sm:right-4 top-2 sm:top-4 w-56 h-[18rem] sm:w-72 sm:h-[22rem] md:w-80 md:h-[26rem] object-cover rounded-[2.2rem] border-2 border-lime-400/30 shadow-2xl rotate-12 transition-transform hover:rotate-6 hover:scale-105"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1200&auto=format&fit=crop"
              alt="Storm Watch Pro - Side View"
              className="absolute right-24 sm:right-32 md:right-40 bottom-0 w-56 h-[18rem] sm:w-72 sm:h-[22rem] md:w-80 md:h-[26rem] object-cover rounded-[2.2rem] border-2 border-lime-400/30 shadow-2xl -rotate-6 transition-transform hover:rotate-0 hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
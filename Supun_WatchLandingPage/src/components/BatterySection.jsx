import React from 'react';

const BatterySection = () => {
  return <section className="w-full py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          
          <div className="flex justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
                alt="Smartwatch close-up"
                className="w-72 h-96 object-cover rounded-[3rem] border border-gray-800 shadow-2xl"
              />
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Battery life for days.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              When you're on the second day of a backpacking trip, the final leg
              of a triathlon, or diving along a coral reef the last thing you want
              to think about is running out of battery. With longer battery life
              than ever, you can take on almost anything and have energy to spare.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-6">
              <div>
                <p>Up to</p>
                <div className="text-4xl font-bold text-lime-400 mb-2">
                  36 hours
                </div>
                <p className="text-gray-400">of normal usage</p>
              </div>
              <div>
                <p>Up to</p>
                <div className="text-4xl font-bold text-lime-400 mb-2">
                  60 hours
                </div>
                <p className="text-gray-400">on low power settings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};

export default BatterySection;
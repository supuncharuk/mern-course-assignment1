import React from 'react';
import { HeartIcon, ActivityIcon, DropletIcon, MoonIcon } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <HeartIcon className="text-red-500" size={20} />,
      title: 'Heart Health Notifications',
      description:
        'Receive notifications of unusually high or low heart rates and irregular heart rhythms',
    },
    {
      icon: <ActivityIcon className="text-green-500" size={20} />,
      title: 'ECG',
      description:
        'The ECG app can record your heartbeat and rhythm using the electrical heart sensor',
    },
    {
      icon: <DropletIcon className="text-blue-500" size={20} />,
      title: 'Blood Oxygen',
      description:
        'Get readings of your blood oxygen for insights into an important indicator of your overall wellness',
    },
    {
      icon: <MoonIcon className="text-purple-500" size={20} />,
      title: 'Sleep Tracking',
      description:
        'Keep track of your sleep. See how much time you spend in three sleep stages: REM, Core, and Deep',
    },
  ];
  const left = features.slice(0, 2);
  const right = features.slice(2);
  return (
    <section className="relative w-full py-24 overflow-hidden bg-black bg-[url('https://images.unsplash.com/photo-1558126319-c9feecbf57ee?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center">
      
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,120,0.12),transparent_60%)]"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-16">
          Powerful <span className="text-lime-400">health</span> features
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 items-center">
          
          <div className="space-y-10">
            {left.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1 bg-gray-900/70 p-3 rounded-lg ring-1 ring-gray-800">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-white text-xl font-semibold mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center order-first lg:order-none">
            <div className="relative">
              <div className="absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(0,255,120,0.15),transparent_60%)] blur-2xl"></div>
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/10 to-emerald-500/10 rounded-full blur-3xl"></div>
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1558126319-c9feecbf57ee?q=80&w=1000&auto=format&fit=crop"
                    alt="Smartwatch displaying health metrics"
                    className="w-full h-full object-contain p-6"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-10">
            {right.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1 bg-gray-900/70 p-3 rounded-lg ring-1 ring-gray-800">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-white text-xl font-semibold mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
import React from 'react';

const Footer = () => {
  const stormLinks = ['Our Company', 'Our Story', 'Career', 'Site Map'];
  const supportLinks = ['Contact Us', 'FAQ', 'Customer Care', 'Warranty', 'Shipping', 'Track Order'];
  const socialLinks = ['Instagram', 'Facebook', 'LinkedIn', 'Twitter'];
  
  return (
    <footer className="w-full bg-black py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-10 md:mb-14">
          
          <div className="p-4">
            <div className="flex items-center space-x-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-black rounded-full"></div>
              </div>
              <span className="text-2xl md:text-3xl font-bold">Storm Watch</span>
            </div>
          </div>
          
          <div className="rounded-xl md:rounded-2xl bg-gradient-to-b from-gray-900/50 to-transparent p-4 sm:p-6">
            <h3 className="text-lime-400 font-semibold mb-3 md:mb-5 text-base md:text-lg">Storm</h3>
            <ul className="space-y-2 md:space-y-3">
              {stormLinks.map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 sm:p-6">
            <h3 className="text-gray-300 font-semibold mb-3 md:mb-5 text-base md:text-lg">Support</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:block md:space-y-3">
              {supportLinks.map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 sm:p-6">
            <h3 className="text-gray-300 font-semibold mb-3 md:mb-5 text-base md:text-lg">Social Media</h3>
            <ul className="space-y-2 md:space-y-3">
              {socialLinks.map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm md:text-base text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 pt-6 border-t border-gray-800">
          <div className="text-xs sm:text-sm text-gray-500 sm:col-span-2 lg:col-span-1">
            Find strength in numbers. Making progress as an athlete requires
            accurate data and insights.
          </div>
          <div className="text-xs sm:text-sm text-gray-500 hover:text-gray-300 transition-colors">
            <a href="/documentation">Documentation</a>
          </div>
          <div className="text-xs sm:text-sm text-gray-500 hover:text-gray-300 transition-colors">
            <a href="/privacy-policy">Privacy Policy</a>
          </div>
          <div className="text-xs sm:text-sm text-gray-500 hover:text-gray-300 transition-colors">
            <a href="/terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { ArrowRightIcon, PhoneIcon, ScissorsIcon, SparklesIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';


import ss1 from "../assets/ss1.png";
import ss2 from "../assets/ss2.png"; 
import ss3 from "../assets/ss3.png";

export default function StyleSection() {
  const stylists = [
    {
      name: "Oliiac Vandervort",
      role: "MANAGER",
      description: "We are well equipped with years of hair know-how, and ready to create your best look with natural products. Hair is our passion, and our passion shows on every client that walks out of our doors full of confidence.",
      image: ss1,
      layout: "left"
    },
    {
      name: "Morris Homenick",
      role: "HAIR STYLIST/COLORIST",
      description: "Designed to maintain your current colour, blend out a growing root or balance your blonde while providing full and demi-permanent coverage. Our custom kit can disguise grey-white hair.",
      image: ss2,
      layout: "right"
    },
    {
      name: "Nancy Gibson",
      role: "HAIR STYLIST / COLORIST",
      description: "Designed to maintain your current colour, blend out a growing root or balance your blonde while providing full and demi-permanent coverage. Our custom kit can disguise grey-white hair.",
      image: ss3,
      layout: "left"
    }
  ];

  return (
    <div className="bg-white">
    
      <div className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider text-gray-900 mb-6">
              OUR TEAM
            </h2>
            <p className="text-2xl md:text-3xl text-gray-600 max-w-3xl mx-auto">
              Meet Our Expert Stylists
            </p>
          </div>

          {/* Stylists */}
          {stylists.map((stylist, index) => (
            <div key={index} className={`mb-32 last:mb-0`}>
              <div className={`flex flex-col ${stylist.layout === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}>
                
            
                <div className="w-full lg:w-1/2">
                  <div className="relative">
                    <div className="overflow-hidden rounded-3xl shadow-2xl">
                      <img 
                        src={stylist.image} 
                        alt={stylist.name}
                        className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    
                    <div className={`absolute -top-6 ${stylist.layout === 'right' ? '-right-6' : '-left-6'} w-24 h-24 bg-amber-200 rounded-full opacity-20`}></div>
                    <div className={`absolute -bottom-6 ${stylist.layout === 'right' ? '-left-6' : '-right-6'} w-32 h-32 bg-gray-900 rounded-full opacity-10`}></div>
                  </div>
                </div>

            
                <div className="w-full lg:w-1/2">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="h-1 w-16 bg-gray-900"></div>
                        <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">
                          {stylist.role}
                        </span>
                      </div>
                      <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        {stylist.name}
                      </h3>
                    </div>

                    <p className="text-xl text-gray-700 leading-relaxed">
                      {stylist.description}
                    </p>

                    <div className="flex space-x-6 pt-4">
                      <div className="flex items-center space-x-2">
                        <ScissorsIcon className="h-6 w-6 text-amber-600" />
                        <span className="text-gray-700">Hair Cutting</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <SparklesIcon className="h-6 w-6 text-amber-600" />
                        <span className="text-gray-700">Styling</span>
                      </div>
                      {(stylist.role.includes('COLORIST') || stylist.role.includes('COLOR')) && (
                        <div className="flex items-center space-x-2">
                          <div className="h-6 w-6 rounded-full bg-gradient-to-r from-amber-400 to-red-500"></div>
                          <span className="text-gray-700">Coloring</span>
                        </div>
                      )}
                    </div>

                    <button className="group flex items-center mt-12 text-xl font-bold text-gray-900 hover:text-black transition-colors duration-300">
                      <span className="border-b-2 border-gray-900 pb-2 group-hover:border-black">
                        BOOK APPOINTMENT
                      </span>
                      <ArrowRightIcon className="ml-4 h-6 w-6 group-hover:translate-x-3 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}


          {/* Call to Action */}
          <div className="mt-32 text-center">
            <div className="inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-full">
              <PhoneIcon className="h-6 w-6 mr-4" />
              <span className="text-xl font-medium">Ready to Transform Your Look?</span>
              <button className="ml-8 px-6 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-colors">
                CALL NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* PRICING LIST SECTION -*/}
      <div className="mt-0">
        
        <div className="relative bg-black py-24 overflow-hidden">
       
          <div className="absolute inset-0 w-screen left-1/2 -translate-x-1/2 bg-black"></div>
          
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Pricing Header */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center justify-center mb-8">
                <CurrencyDollarIcon className="h-16 w-16 text-amber-50 mr-6" />
                <h3 className="text-6xl md:text-7xl font-bold text-white tracking-tight">
                  Pricing List
                </h3>
              </div>
              <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
                Transparent pricing for all our services. No hidden fees, no surprises.
              </p>
            </div>

            {/* Pricing Table */}
            <div className="max-w-5xl mx-auto">
              <div className="space-y-12">
                {/* Service 1 */}
                <div className="flex justify-between items-center py-8 border-b border-gray-800">
                  <span className="text-3xl md:text-4xl text-white">
                    HAIR CUT WITH BLOW DRY
                  </span>
                  <div className="flex items-center">
                    <div className="h-px bg-gray-700 w-32 mx-8 flex-grow"></div>
                    <span className="text-4xl md:text-5xl font-bold text-amber-50">
                      $35
                    </span>
                  </div>
                </div>
                
                {/* Service 2 */}
                <div className="flex justify-between items-center py-8 border-b border-gray-800">
                  <span className="text-3xl md:text-4xl text-white">
                    BLOW DRY & CURLS
                  </span>
                  <div className="flex items-center">
                    <div className="h-px bg-gray-700 w-32 mx-8 flex-grow"></div>
                    <span className="text-4xl md:text-5xl font-bold text-amber-50">
                      $25
                    </span>
                  </div>
                </div>
                
                {/* Service 3 */}
                <div className="flex justify-between items-center py-8 border-b border-gray-800">
                  <span className="text-3xl md:text-4xl text-white">
                    COLOR & HIGHLIGHTS
                  </span>
                  <div className="flex items-center">
                    <div className="h-px bg-gray-700 w-32 mx-8 flex-grow"></div>
                    <span className="text-4xl md:text-5xl font-bold text-amber-50">
                      $100
                    </span>
                  </div>
                </div>
                
                {/* Service 4 */}
                <div className="flex justify-between items-center py-8">
                  <span className="text-3xl md:text-4xl text-white">
                    SHAMPOO & SET
                  </span>
                  <div className="flex items-center">
                    <div className="h-px bg-gray-700 w-32 mx-8 flex-grow"></div>
                    <span className="text-4xl md:text-5xl font-bold text-amber-50">
                      $45
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-20 pt-12 border-t border-gray-800 text-center">
              <p className="text-gray-400 text-xl mb-10">
                * Complimentary consultation included • Senior stylist rates may vary
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                <button className="group px-14 py-5 bg-amber-50 text-black text-2xl font-bold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-2xl">
                  <span className="flex items-center justify-center">
                    VIEW FULL PRICE LIST
                    <ArrowRightIcon className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                  </span>
                </button>
                
                <button className="px-14 py-5 bg-transparent border-2 border-amber-100/30 text-amber-100 text-2xl font-bold rounded-full hover:border-amber-50 hover:text-amber-50 transition-all duration-300">
                  BOOK APPOINTMENT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
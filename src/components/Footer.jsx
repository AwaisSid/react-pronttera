import { 
  MapPinIcon, 
  ClockIcon, 
  EnvelopeIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

export default function Footer() {
  return (
    <div className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Left Column - Logo & Address */}
          <div>
            <h2 className="text-4xl font-bold tracking-widest mb-8">
              THE PERFECT CUT
            </h2>
            <div className="flex items-start space-x-4">
              <MapPinIcon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  35 Some street address,<br />
                  New York
                </p>
              </div>
            </div>
          </div>

          {/* Middle Column - Opening Hours */}
          <div>
            <h3 className="text-xl font-bold tracking-widest mb-8 uppercase">
              OPENING HOURS
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                <span className="text-gray-300">Working days</span>
                <span className="font-medium">08:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                <span className="text-gray-300">Saturday</span>
                <span className="font-medium">08:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Sunday</span>
                <span className="font-medium">CLOSED</span>
              </div>
            </div>
          </div>

          {/* Right Column - Newsletter */}
          <div>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Stay informed about our monthly promotions,<br />
              products & more
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-3 text-gray-400">
                  EMAIL
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder=""
                    className="w-full bg-transparent border-0 border-b-2 border-gray-700 py-3 text-white focus:outline-none focus:border-gray-400 transition-colors"
                  />
                </div>
              </div>
              
              <button className="group flex items-center justify-between w-full bg-white text-black py-4 px-6 hover:bg-gray-100 transition-colors duration-300">
                <span className="text-lg font-bold tracking-widest uppercase">SEND</span>
                <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>© 2025 THE PERFECT CUT. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
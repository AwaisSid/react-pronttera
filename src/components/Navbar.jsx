export default function Navbar() {
  return (
    <>
    
      <nav className="bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
          
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-white tracking-tight">
                <span className="border border-white px-2 py-1 rounded mr-2">
                  THE
                </span> 
                PERFECT CUT
              </h1>
            </div>
            
        
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a 
                  href="#" 
                  className="text-white hover:text-gray-300 px-3 py-2 text-sm font-medium transition-colors"
                >
                  ABOUT
                </a>
                <a 
                  href="#" 
                  className="text-white hover:text-gray-300 px-3 py-2 text-sm font-medium transition-colors"
                >
                  PRICING
                </a>
                <a 
                  href="#" 
                  className="text-white hover:text-gray-300 px-3 py-2 text-sm font-medium transition-colors"
                >
                  CONTACT
                </a>
              </div>
            </div>

     
            <button className="md:hidden text-white">
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

     
      <div 
        className="relative h-[80vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")'
        }}
      >
 
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
      
        <div className="relative z-10 text-white w-full h-full flex items-center justify-end">

          <div className="h-full w-full md:w-3/4 lg:w-1/2 
                         backdrop-blur-lg bg-gradient-to-l from-black/60 via-black/40 to-transparent
                         flex flex-col justify-center items-center
                         p-8 md:p-12 lg:p-16">
            <div className="max-w-xl text-center">
              <h2 className="text-4xl md:text-6xl font-light tracking-widest mb-2">
                THE
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-wider mb-8">
                PERFECT CUT
              </h1>
              
              <p className="text-lg md:text-xl mb-12 leading-relaxed">
                We see "YOU" and we create the look that<br />
                matches best your personality
              </p>
              
              <div className="mt-16 pt-8 border-t border-white/40">
                <p className="text-sm md:text-base tracking-widest">
                  NEWYORK - SINCE 2000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
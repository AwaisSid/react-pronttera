import { 
  ClockIcon, 
  CalendarIcon, 
  HeartIcon, 
  StarIcon, 
  UserGroupIcon, 
  ArrowRightIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* First Section */}
      <div 
        className="relative min-h-[80vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")'
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex justify-start">
            <div className="w-full md:w-2/3 lg:w-1/2">
              <div className="backdrop-blur-md bg-black/50 p-10 md:p-12 lg:p-16 rounded-2xl border border-amber-900/30">
                <div className="mb-12 text-left">
                  <h2 className="text-5xl md:text-7xl font-light tracking-wider text-amber-200 mb-6">
                    ABOUT
                  </h2>
                  <p className="text-2xl md:text-3xl text-white/90 max-w-2xl">
                    We tell amazing stories with hair
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <p className="text-lg text-gray-200 leading-relaxed">
                      You dream about sleek, healthy looking hair that looks picture perfect, ready to rock on any occasion? We will make your dreams come true.
                    </p>
                    
                    <button className="group flex items-center text-lg font-semibold text-amber-300 hover:text-amber-200 transition-colors duration-300">
                      VIEW MORE
                      <ArrowRightIcon className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     {/* Natural Styling Section */}
<div className="py-32 px-4 relative">

  <div 
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1559599101-f09722fb4948?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")'
    }}
  >

    <div className="absolute inset-0 bg-black/70"></div>
  </div>
  
  {/* Content Container */}
  <div className="relative z-10 max-w-5xl mx-auto">
    <div className="flex justify-center">
      
      <div className="backdrop-blur-xl bg-black/40 p-12 md:p-16 rounded-3xl border border-white/10 max-w-3xl text-center">
        
        {/* Decorative elements */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-200 rounded-full opacity-20"></div>
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-200 rounded-full opacity-20"></div>
        
        {/* Content */}
        <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
          Natural styling and cuts
        </h3>
        
        <div className="h-1 w-24 bg-amber-300 mx-auto mb-10"></div>
        
        <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-2xl mx-auto">
          You dream about sleek, healthy looking hair that looks picture perfect, ready to rock on any occasion? We will make your dreams come true.
        </p>
        
   
       
      </div>
    </div>
  </div>
</div>

     {/* Opening Hours Section*/}
<div className="py-24 px-4 bg-black">
  <div className="max-w-6xl mx-auto">
    <div className="bg-white rounded-3xl shadow-2xl p-12">
      {/* Header */}
      <div className="flex items-center mb-16">
        <div className="p-4 bg-amber-500 rounded-2xl mr-6">
          <ClockIcon className="h-12 w-12 text-white" />
        </div>
        <div>
          <h3 className="text-5xl font-bold text-gray-900 mb-3">WELCOME</h3>
          <p className="text-2xl text-gray-700">Opening Hours</p>
        </div>
      </div>
      
      {/* Main Content with Vertical Divider */}
      <div className="flex flex-col lg:flex-row items-start">
        {/* Left: BOOK NOW Section */}
        <div className="lg:w-2/5 lg:pr-12 mb-12 lg:mb-0">
          <button className="w-full bg-gray-900 text-white py-5 rounded-xl text-2xl font-bold hover:bg-black transition-colors duration-300 mb-12 transform hover:scale-[1.02] shadow-lg">
            BOOK NOW
          </button>
          
          <div className="space-y-8">
            <div className="flex items-center">
              <CalendarIcon className="h-8 w-8 text-gray-700 mr-4" />
              <div>
                <p className="text-xl font-medium text-gray-900">Easy Online Booking</p>
                <p className="text-gray-600">24/7 Appointment System</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <CalendarIcon className="h-8 w-8 text-gray-700 mr-4" />
              <div>
                <p className="text-xl font-medium text-gray-900">Flexible Scheduling</p>
                <p className="text-gray-600">Choose Your Preferred Time</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Vertical Divider  */}
        <div className="hidden lg:block w-px h-96 bg-gray-300 mx-12"></div>
        
        {/* Right: Opening Hours  */}
        <div className="lg:w-3/5 lg:pl-12">
          <div className="space-y-10">
            {/* Monday to Friday */}
            <div className="flex justify-between items-center pb-8 border-b border-gray-300">
              <div className="flex items-center">
                <CalendarIcon className="h-8 w-8 text-gray-700 mr-6" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">MONDAY TO FRIDAY</p>
                  <p className="text-lg text-gray-600">Weekdays Service</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">08:00 - 20:00</p>
                <p className="text-lg text-gray-600">12 Hours Daily</p>
              </div>
            </div>
            
            {/* Saturday */}
            <div className="flex justify-between items-center pb-8 border-b border-gray-300">
              <div className="flex items-center">
                <CalendarIcon className="h-8 w-8 text-gray-700 mr-6" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">SATURDAY</p>
                  <p className="text-lg text-gray-600">Weekend Service</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">10:00 - 18:00</p>
                <p className="text-lg text-gray-600">8 Hours</p>
              </div>
            </div>
            
            {/* Sunday */}
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <CalendarIcon className="h-8 w-8 text-gray-700 mr-6" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">SUNDAY</p>
                  <p className="text-lg text-gray-600">Weekend Service</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">10:00 - 18:00</p>
                <p className="text-lg text-gray-600">8 Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Note */}
      <div className="mt-16 pt-8 border-t border-gray-300">
        <p className="text-center text-gray-600 text-lg">
          Walk-ins welcome based on availability • Late appointments available
        </p>
      </div>
    </div>
  </div>
</div>

      {/* Features Section */}
<div className="py-24 px-4 bg-white">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Feature 1 - Personalized Experience */}
      <div className="bg-gradient-to-br from-amber-50 to-white p-10 rounded-3xl shadow-xl">
        <div className="flex items-start mb-8">
          <div className="p-4 bg-amber-100 rounded-2xl mr-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight uppercase" style={{fontFamily: "'Montserrat', sans-serif"}}>
            PERSONALIZED EXPERIENCE
          </h3>
        </div>
        <p className="text-gray-600 leading-relaxed pl-20">
          Each guest is our favourite guest. Come and make sure that our service is exceptional.
        </p>
      </div>
      
      {/* Feature 2 - Professional Care */}
      <div className="bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl shadow-xl">
        <div className="flex items-start mb-8">
          <div className="p-4 bg-blue-100 rounded-2xl mr-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight uppercase" style={{fontFamily: "'Montserrat', sans-serif"}}>
            PROFESSIONAL CARE
          </h3>
        </div>
        <p className="text-gray-600 leading-relaxed pl-20">
          All products we use are professional and have proven efficiency. No compromises.
        </p>
      </div>
      
      {/* Feature 3 - WE CARE WHAT WE DO */}
      <div className="bg-gradient-to-br from-emerald-50 to-white p-10 rounded-3xl shadow-xl">
        <div className="flex items-start mb-8">
          <div className="p-4 bg-emerald-100 rounded-2xl mr-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight uppercase" style={{fontFamily: "'Montserrat', sans-serif"}}>
            WE CARE WHAT WE DO
          </h3>
        </div>
        <p className="text-gray-600 leading-relaxed pl-20">
          People that you'll meet in our studio are doing job they love. Come and make sure there is a difference.
        </p>
      </div>
    </div>
  </div>
</div>
    </div>
  );
}
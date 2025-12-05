export default function ContactSection() {
  return (
    <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      <div className="flex flex-col lg:flex-row">
        
        {/* Left Image Section */}
        <div className="lg:w-1/2">
          <div 
            className="relative min-h-[600px] lg:min-h-screen"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-8">
              <div className="backdrop-blur-sm bg-black/40 p-10 max-w-lg text-center">
                <h2 className="text-5xl md:text-6xl font-bold text-white">
                  WE WOULD LIKE TO HEAR FROM YOU
                </h2>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Form Section */}
        <div className="lg:w-1/2 bg-amber-50 p-8 md:p-16">
          <div className="max-w-xl mx-auto">
            
            {/* Form */}
            <form className="space-y-12">
              {/* Two Column Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                    FIRST NAME
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-0 border-b border-gray-400 py-3 text-gray-900 focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                    LAST NAME
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-0 border-b border-gray-400 py-3 text-gray-900 focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                    PHONE
                  </label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-0 border-b border-gray-400 py-3 text-gray-900 focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                    EMAIL
                  </label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-0 border-b border-gray-400 py-3 text-gray-900 focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>
              
              {/* Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">
                  INTERESTED IN
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="h-5 w-5 border-2 border-gray-900 rounded-none mr-4 text-gray-900"
                    />
                    <span className="text-gray-900">Hair cut</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="h-5 w-5 border-2 border-gray-900 rounded-none mr-4 text-gray-900"
                    />
                    <span className="text-gray-900">Coloring</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="h-5 w-5 border-2 border-gray-900 rounded-none mr-4 text-gray-900"
                    />
                    <span className="text-gray-900">Straightning</span>
                  </label>
                </div>
              </div>
              
              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                  MESSAGE
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-0 border-b border-gray-400 py-3 text-gray-900 focus:outline-none focus:border-gray-900 resize-none"
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <div>
                <button 
                  type="submit"
                  className="w-full bg-gray-900 text-white py-4 text-lg font-bold uppercase tracking-widest hover:bg-black"
                >
                  SEND MESSAGE
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
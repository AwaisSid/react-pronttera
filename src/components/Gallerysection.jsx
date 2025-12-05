import insta from '../assets/insta.png';
export default function GallerySection() {
  return (
    <div className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        
    
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Image 1 - Hair Coloring */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1522338140262-f46f5913618a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Hair Coloring"
              className="w-full h-[400px] object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
          
          {/* Image 2 - Hair Straightening */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1559599101-f09722fb4948?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Hair Straightening"
              className="w-full h-[400px] object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
          
          {/* Image 3 - Hair Cutting */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Hair Cutting"
              className="w-full h-[400px] object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Instagram Follow Image */}
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img 
              src={insta}
              alt="Follow on Instagram"
              className="w-400px h-[300px] object-cover"
            />
            
        
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col items-center justify-end p-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">IG</span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">FOLLOW US</h3>
                <p className="text-white/90">@perfectcutstudio</p>
              </div>
            </div>
          </div>


          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
              alt="Hair Highlights"
              className="w-full h-[300px] md:h-[400px] object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
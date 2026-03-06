import React from "react";

function Hero() {
  return (
    <section className="w-full mt-2 px-4 sm:px-6 lg:px-12">
      <div className="relative w-full overflow-hidden rounded-3xl">
        
        {/* Image */}
        <img
          src="/hero-img.jpg"
          alt="construction"
          className="w-full h-[450px] sm:h-[500px] lg:h-[600px] object-cover"
        />

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-start">
          <div className="ml-3 sm:ml-10 lg:ml-16 mt-5 sm:mt-10 lg:mt-20 text-white max-w-md">
            
            <h1 className="text-4xl font-grotesk sm:text-5xl lg:text-7xl font-bold leading-none">
              Real Estate for business
            </h1>

            <h2 className="text-xm font-grotesk sm:text-xl lg:text-2xl font-light mt-2">
              Rent, sale and selection of objects – from offices to warehouses
            </h2>

            <button className="mt-6 bg-white text-black px-6 py-2 sm:px-10 sm:py-3 rounded-full font-medium hover:bg-gray-200 transition">
              Start cooperation
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
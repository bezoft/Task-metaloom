import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

function Catalog() {
  const items = [
    {
      title: "Офисные помещения",
      count: "4000+ объектов",
      img: "/c1.jpg",
    },
    {
      title: "Складские помещения",
      count: "1000+ объектов",
      img: "/c2.jpg",
    },
    {
      title: "Земельные участки",
      count: "2000+ объектов",
      img: "/c4.jpg",
    },
    {
      title: "Земельные участки",
      count: "2000+ объектов",
      img: "/c3.webp",
    },
     {
      title: "Складские помещения",
      count: "1000+ объектов",
      img: "/c2.jpg",
    },
    {
      title: "Земельные участки",
      count: "2000+ объектов",
      img: "/c4.jpg",
    },
    {
      title: "Земельные участки",
      count: "2000+ объектов",
      img: "/c3.webp",
    },
  ];

const scrollRef = useRef<HTMLDivElement | null>(null);

const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    const scrollAmount = 300;

         if (!container) return;

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="lg:px-6 lg:py-12">
      <div className="w-full lg:px-6 flex flex-col lg:flex-row gap-10 lg:items-start lg:justify-between">
        
        {/* Left text */}
        <div className="max-w-sm px-6 lg:px-0">
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Catalog of objects
          </h2>
          <p className="text-gray-500 mt-4">
            A wide selection of real estate for your business.
          </p>
        </div>

        {/* Cards */}
        <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 no-scrollbar px-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="w-[200px] md:min-w-[200px] flex-shrink-0"
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
              </div>

              <div className="mt-3">
                <h3 className="text-sm font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="justify-end gap-3 mt-3 mr-6 hidden lg:flex">
        <button
        onClick={() => scroll("left")}
        className="w-10 h-10 rounded-full hover:bg-black hover:text-white cursor-pointer border flex items-center justify-center">
          <ArrowLeft/>
        </button>
        
        <button
        onClick={() => scroll("right")}
        className="w-10 h-10 rounded-full border hover:bg-black hover:text-white cursor-pointer flex items-center justify-center">
          <ArrowRight/>
        </button>
      </div>
    </section>
  );
}

export default Catalog;
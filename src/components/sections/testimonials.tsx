import { useRef } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

function Testimonials() {

const scrollRef = useRef<HTMLDivElement | null>(null);

const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    const scrollAmount = 350;

     if (!container) return;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

const reviews = [
  {
    text: "The team helped us find the perfect office space quickly. Their communication was clear and the entire process was handled professionally.",
    name: "Sarah Johnson",
    role: "Startup Founder",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    text: "Excellent service from start to finish. They understood our requirements and presented several great property options within days.",
    name: "Michael Carter",
    role: "Business Owner",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    text: "Very professional and reliable agency. They guided us through every step and made the transaction smooth and stress-free.",
    name: "Emily Rodriguez",
    role: "Retail Manager",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    text: "We were impressed by the quality of properties they offered. The team was responsive and always ready to help.",
    name: "David Thompson",
    role: "Operations Director",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    text: "Great experience working with them. They found a warehouse that perfectly matched our logistics needs.",
    name: "James Walker",
    role: "Logistics Manager",
    avatar: "https://i.pravatar.cc/150?img=21",
  },
  {
    text: "Highly recommended. Their expertise in commercial real estate made the entire search process much easier.",
    name: "Olivia Martinez",
    role: "Restaurant Owner",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    text: "Professional approach and excellent support during negotiations. We felt confident throughout the deal.",
    name: "Daniel Lee",
    role: "Investor",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    text: "They quickly understood our business needs and provided several suitable property options. Very efficient team.",
    name: "Sophia Brown",
    role: "Marketing Director",
    avatar: "https://i.pravatar.cc/150?img=44",
  },
  {
    text: "Reliable and trustworthy agency. The process was transparent and well organized from beginning to end.",
    name: "William Harris",
    role: "Entrepreneur",
    avatar: "https://i.pravatar.cc/150?img=60",
  },
];

  return (
    <section className="w-full px-6 pb-10">
      <div className="w-full lg:px-6 mx-auto">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Testimonials
        </h2>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar"
        >
          <div className="flex gap-5 min-w-max">
            {reviews.map((review, i) => (
              <div
  key={i}
  className="bg-gray-100 w-80 rounded-2xl p-6 shrink-0 flex flex-col"
>
  <Quote className="text-[#80A9C6] w-8 h-8 mb-4" />

  <p className="text-gray-600 text-sm leading-relaxed">
    {review.text}
  </p>

  {/* Author */}
  <div className="flex items-center gap-3 mt-auto pt-6">
    <img
      src={review.avatar}
      alt={review.name}
      className="w-10 h-10 rounded-full object-cover"
    />

    <div>
      <p className="text-sm font-semibold text-gray-900">
        {review.name}
      </p>
      <p className="text-xs text-gray-500">
        {review.role}
      </p>
    </div>
  </div>
</div>
            ))}
          </div>
        </div>

        {/* Desktop arrows */}
        <div className="justify-end gap-3 mt-6 hidden lg:flex">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border hover:bg-black hover:text-white flex items-center justify-center"
          >
            <ArrowLeft />
          </button>

          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border hover:bg-black hover:text-white flex items-center justify-center"
          >
            <ArrowRight />
          </button>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
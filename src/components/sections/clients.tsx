import React from "react";

function Clients() {
  const logos = [
    { name: "logoipsum-423.png" },
    { name: "logoipsum-414.png" },
    { name: "logoipsum-382.png" },
    { name: "logoipsum-372.png" },
    { name: "logoipsum-356.png" },
  ];

  return (
    <section className="w-full py-10">
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center gap-20 min-w-max px-6">
          {logos.map((logo, i) => (
            <div key={i} className="shrink-0 flex items-center justify-center">
              <img
                src={`/${logo.name}`}
                alt="client logo"
                className="h-7 grayscale w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Clients;
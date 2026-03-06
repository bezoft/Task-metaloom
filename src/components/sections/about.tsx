
function About() {
  return (
    <section className="w-full bg-white py-4 px-4 sm:px-6 lg:py-12">
      <div className="w-full px-2 lg:px-6 mx-auto flex flex-col md:justify-center md:items-center lg:flex-row lg:justify-between gap-8 items-start">
        {/* Left content */}
        <div className="space-y-3">
          <h2 className="text-4xl font-bold text-gray-900">About Us</h2>
          <p className="text-gray-600 leading-relaxed max-w-xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-10 min-[1396px]:grid-cols-4 min-[1396px]:gap-x-8 min-[1396px]:gap-y-8 min-[1396px]:justify-items-center min-[1396px]:items-center">
          <Stat number="10+" label="лет на рынке" />
          <Stat number="1000+" label="успешных сделок" />
          <Stat number="4000+" label="объектов в нашей" />
          <Stat number="95%" label="довольных клиентов" />
        </div>
      </div>
    </section>
  )
}

type StatProps = {
  number: string;
  label: string;
};

function Stat({ number, label }: StatProps) {
  return (
    <div className="flex flex-col">
      <span className="text-4xl md:text-5xl font-bold text-gray-900">
        {number}
      </span>
      <span className="text-sm text-gray-500 mt-2">{label}</span>
    </div>
  );
}

export default About

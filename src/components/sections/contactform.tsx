
export default function ContactForm() {
  return (
    <section className="bg-[#2f2f2f] text-white py-14 px-6 flex justify-center">
      <div className="w-full max-w-3xl">

        {/* Title */}
        <h2 className="text-3xl font-semibold mb-4">
          Let’s Discuss Collaboration
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-300 mb-10 max-w-xl">
          If you have questions or proposals, leave your contact details.
          We will get back to you shortly.
        </p>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">

          {/* Name */}
          <input
            type="text"
            placeholder="Name"
            className="bg-transparent border-b border-gray-500 pb-2 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Phone"
            className="bg-transparent border-b border-gray-500 pb-2 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent border-b border-gray-500 pb-2 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
          />

          {/* Task */}
          <input
            type="text"
            placeholder="Briefly describe your request"
            className="bg-transparent border-b border-gray-500 pb-2 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
          />

          {/* Button */}
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              className="bg-white text-black rounded-full w-full px-10 py-3 text-sm font-medium hover:bg-gray-200 transition"
            >
              Submit Request
            </button>
          </div>

        </form>

        {/* Policy */}
        <p className="text-xs text-gray-400 text-center mt-6">
          By clicking the button, you agree to the privacy policy.
        </p>

      </div>
    </section>
  );
}
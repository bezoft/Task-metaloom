
export default function Footer() {
  const links = [
    "About Us",
    "Catalog",
    "Work Stages",
    "Reviews",
    "Contacts",
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-6">

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-8 text-sm text-gray-700">
          {links.map((link, i) => (
            <a
              key={i}
              href="#"
              className="hover:text-black transition"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Company. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
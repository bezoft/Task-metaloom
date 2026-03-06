import  { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <header className="bg-white relative">
      <div className="px-6 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className='flex items-center justify-between'>
          {/* Logo */}
          <div className="flex-shrink-0 lg:px-6">
            <a href='/'>
              <img src='/logoipsum-423.png'
                className='w-28 sm:w-32 h-auto grayscale'
                alt='logo'
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:px-6 lg:flex items-center text-base xl:text-sm space-x-10 xl:space-x-10">
            <a href="#" aria-label='#' className="text-gray-700 hover:text-[#80A9C6] font-medium transition-colors duration-200">
              About Us
            </a>

            <a href="#" aria-label="#" className="text-gray-700 hover:text-[#80A9C6] font-medium transition-colors duration-200">
              Catalog
            </a>

            <a href="#" aria-label="#" className="text-gray-700 hover:text-[#80A9C6] font-medium transition-colors duration-200">
              Work Stages
            </a>

            <a href="#" aria-label="#" className="text-gray-700 hover:text-[#80A9C6] font-medium transition-colors duration-200">
              Reviews
            </a>
            <a href="#" aria-label="#" className="text-gray-700 hover:text-[#80A9C6] font-medium transition-colors duration-200">

              Contacts
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleDrawer}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isDrawerOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
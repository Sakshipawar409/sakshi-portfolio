import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import SideNav from './SideNav';

function joinClassNames(...classes) {
  return classes.filter(Boolean).join(' ');
}
const Navbar = () => {
  const location = useLocation();
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [navigation, setNavigation] = useState([
    {
      id: 1,
      name: 'About me',
      href: '/',
      isActive: location.pathname === '/',
    },
    {
      id: 2,
      name: 'Project',
      href: '/projects',
      isActive: location.pathname === '/projects',
    },
    {
      id: 3,
      name: 'Resume',
      href: '/resume',
      isActive: location.pathname === '/resume',
    },
    {
      id: 4,
      name: 'Contact',
      href: '/contact',
      isActive: location.pathname === '/contact',
    },
    

  ]);

  useEffect(() => {
    setNavigation(
      navigation.map((item) =>
        item.href === location.pathname
          ? { ...item, isActive: true }
          : { ...item, isActive: false }
      )
    );
  }, [location]);

  useEffect(() => {
    setIsSideNavOpen(false);
  }, [location]);

  return (
    <div
      className="fixed top-[3px] left-[6px] right-[6px] z-50 flex justify-center pointer-events-none"
    >
      <div
        className="w-full max-w-4xl pointer-events-auto backdrop-blur-md bg-white/70 border border-gray-300 text-gray-800 min-h-[56px] rounded-full shadow-lg px-4"
      >
        <SideNav
          navigation={navigation}
          isOpen={isSideNavOpen}
          setIsOpen={setIsSideNavOpen}
        />

        <nav className="flex items-center justify-between h-full">
          {/* Mobile toggle */}
          <button
            className="block lg:hidden text-gray-500 focus:outline-none"
            onClick={() => setIsSideNavOpen(!isSideNavOpen)}
          >
            {isSideNavOpen ? (
              <XMarkIcon className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-7 w-7" aria-hidden="true" />
            )}
          </button>

          {/* Logo */}
          <div className="lg:inline-block ml-2 hidden cursor-pointer text-xl font-semibold text-orange-800 tracking-wider">
            SAKSHI
          </div>
          <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 text-lg font-semibold text-orange-800">
            SAKSHI
          </div>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex space-x-4 ml-auto pr-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.href}
                  className={joinClassNames(
                    'text-sm font-medium px-3 py-2 rounded-full transition-all duration-300',
                    item.isActive
                      ? 'bg-orange-700 text-white shadow-sm'
                      : 'text-orange-700 hover:text-black hover:bg-orange-100'
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;

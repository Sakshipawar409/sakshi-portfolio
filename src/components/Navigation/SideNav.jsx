import React from 'react';
import { Link } from 'react-router-dom';
import Slideover from './Slideover';
import './styles.css';

function joinClassNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const SideNav = ({ navigation, isOpen, setIsOpen }) => {
  return (
    <>
      <Slideover
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        header={
          <div
            className={`mb-4 ml-4 mr-4 flex flex-row justify-between content-start`}
          >
            <div>
              <h5
                className={`mb-2 text-xl font-medium leading-tight filter-none
                        text-black-900 `}
              >
                SAKSHI
              </h5>

              <p className='text-neutral-500  filter-none'>
                Student
              </p>
            </div>
          </div>
        }
        content={
          <ul className={`side-nav ml-4 mr-4`}>
            {navigation.map((item) => (
              <li
                key={item.id}
                className={joinClassNames(
                  item.isActive ? 'active' : '',
                  'side-nav-item'
                )}
                onClick={() => {
                  console.log(isOpen);
                }}
              >
                <Link
                  to={item.href}
                  className={`side-nav-link mb-1 p-4 ${item.isActive ? 'active' : ''
                    }}`}
                  aria-current={item.isActive ? 'page' : undefined}
                >
                  <i>{item.icon}</i>
                  <span className='pl-4 text-stone-900'>
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />
    </>
  );
};

export default SideNav;

import {
  EnvelopeIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/outline';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 mb-10 text-stone-900">
      <h1 className="text-4xl font-bold mb-10 text-center"></h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold mb-2">Say hello</h2>

          {/* <div className="flex items-center space-x-3">
            <DevicePhoneMobileIcon className="w-5 h-5 text-teal-600" />
            <p className="text-base">+91 </p>
          </div> */}

          <div className="flex items-center space-x-3">
            <EnvelopeIcon className="w-5 h-5 text-indigo-600" />
            <p className="text-base text-orange-700 ">sakshipawar1242004@gmail.com</p>
          </div>

          <div className="flex items-center space-x-3">
            <FaGithub className="w-5 h-5 text-gray-800" />
            <a
              href="https://github.com/Sakshipawar409"
              className="text-base text-orange-700 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Sakshipawar409
            </a>
          </div>

          <div className="flex items-center space-x-3">
            <FaLinkedin className="w-5 h-5 text-[#0A66C2]" />
            <a
              href="https://www.linkedin.com/in/sakshi-pawar-44b454258"
              className="text-base text-orange-700 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Sakshi Pawar
            </a>
          </div>
        </div>

        <div className="space-y-4 text-justify">
          <h2 className="text-2xl font-semibold mb-2">Let’s connect</h2>
          <p className="text-base">
            feel free to reach out!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;

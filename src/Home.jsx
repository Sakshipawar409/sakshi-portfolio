import AboutMe from './components/aboutMe';
import '../src/main.css';

const Home = ({ items }) => {
  return (
    <div className='bg-[#fbf5ef] min-h-screen'>
      <AboutMe />

      <section className='px-6 sm:px-8 py-12 max-w-5xl mx-auto'>
        <h2 className='text-3xl font-bold mb-8 text-center'></h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {items.map((project, idx) => (
            <a
              key={idx}
              href={project.link}
              target='_blank'
              rel='noopener noreferrer'
              className='bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300'
            >
              <img
                src={project.image}
                alt={project.name}
                className='w-full h-48 object-cover'
              />
              <div className='p-4'>
                <h3 className='text-xl font-semibold mb-1'>{project.name}</h3>
                <p className='text-sm text-gray-600 dark:text-gray-400 mb-2'>
                  {project.type} • {project.date}
                </p>
                <p className='text-sm'>{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

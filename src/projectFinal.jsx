import React from 'react';
import projects from './projects.json';

const ProjectsFinal = () => {
  return (
    <section className='px-8 py-16 max-w-5xl mx-auto bg-[#fbf5ef]'>
      <h2 className='text-3xl font-bold mb-8'>Projects</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.link}
            target='_blank'
            rel='noopener noreferrer'
            className='border rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white text-black'
          >
            <img
              src={project.image}
              alt={project.name}
              className='w-full h-55 object-cover'
            />
            <div className='p-4'>
              <h3 className='text-xl font-semibold'>{project.name}</h3>
              <p className='text-sm text-gray-600'>{project.type} • {project.date}</p>
              <p className='mt-2'>{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectsFinal;

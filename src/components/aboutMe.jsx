import '../main.css';
import { useEffect, useState } from 'react';
import { RoughNotation, RoughNotationGroup } from 'react-rough-notation';
import Url from '../components/Url';


const quotes = [
  "Fuel: 90% Coffee ☕ 10% Debugging 🐛",
  "Ctrl + Z is my therapy.",
  "This site is held together by duct tape and Stack Overflow.",
  "Still waiting for dark mode IRL.",
  "Todo: Take over the dev world 🌍",
  "Preferred weapon: semicolon ;",
  "Learn one thing deeply. Google the rest.",
  "Imposter syndrome is just you leveling up.",
  "Every error is a plot twist in your learning arc.",
  "Fun fact: I once fixed a bug at 3AM with one eye open.",
  "I write code and occasionally commit crimes against CSS.",
  "Built with React + Tailwind + ✨vibes✨",
  "Yes, I tested this in Firefox. Barely.",
  "Try inspecting this page... there might be secrets 👀",
  "Daily mood: 💻💀🚀🌈",
  "Hey, you’re doing great. Drink water. 🫶",
  "It’s okay to not know everything.",
  "Push your limits, not just your code.",
  "Grew up on cartoons, now I animate divs.",
  "Your dreams called. They’re still waiting.",
  "/* TODO: Add something impressive here */",
  "This site has more versions than Marvel movies.",
  "You don’t need 100 tabs open to be productive. But it helps.",
  "If it works, don't touch it. If it breaks, blame the intern.",
  "This sticky note is sponsored by late-night bugs and existential dread.",
  "404: Motivation not found.",
];


const aboutMe = () => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const handleQuoteClick = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };
  return (
    <>
      <div>
        <div className=' flex flex-col-reverse lg:flex-row items-center bg-[#fbf5ef] justify-center' style={{ marginTop: '1em' }} >
          <main className='w-full max-w-4xl lg:mt-20 flex flex-col items-start justify-center flex-1 pl-8 pr-8 md:px-20 text-base text-justify text-lg sm:text-xl'>
            <div className="w-full text-center mb-10 mt-8 animate-fade-in-up">
              <RoughNotationGroup show={true}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#646767] via-[#635c60] to-[#313333]">
                    <RoughNotation
                      type="underline"
                      color="#F472B6"
                      order={1}
                      padding={2}
                    >
                      Hi
                    </RoughNotation>
                    , I’m{' '}
                  </span>
                  <RoughNotation
                    type="highlight"
                    color="#FDE68A"
                    order={2}
                    padding={6}
                    multiline={true}
                  >
                    Sakshi
                  </RoughNotation>{' '}
                  👋
                </h1>
                <p className="text-lg sm:text-xl mt-2 text-gray-600 italic">
                  A 4th-year engineering student and curious developer, always building, learning, and experimenting. ✨
                </p>
              </RoughNotationGroup>
            </div>

            <RoughNotationGroup show={true}>
              <p className='mb-6 font-bold text-left'>
                Welcome to my Web-Home!! I&apos;m Sakshi, &nbsp;
                <RoughNotation
                  type='highlight'
                  color='#FDE68A'
                  order='1'
                  multiline={true}
                >
                  a curious developer
                </RoughNotation>
                &nbsp;on a mission to build, learn, and lead.
              </p>

              <p className='mb-4 indent-8'>
                I love building projects, exploring new technologies, and solving real-world problems &nbsp;
                <RoughNotation
                  type='underline'
                  color='#60A5FA'
                  order='2'
                  multiline={true}
                  className='font-large'
                >
                  through code. 
                </RoughNotation>
                
              </p>

              <p className='mb-4 indent-8'>
                I've built projects like  &nbsp;
                <RoughNotation
                  type='highlight'
                  color='#bfdbfe'
                  order='3'
                  className='italic'
                >
                  Book Barter System  
                </RoughNotation>
                &nbsp; - A platform to exchange books among students, and &nbsp;
                <RoughNotation
                  type='highlight'
                  color='#bfdbfe'
                  order='4'
                  className='italic'
                >
                  EduTrack
                </RoughNotation>
                &nbsp;- A Student Activity Tracker where I focused on creating user-friendly and efficient solutions. I enjoy learning continuously, 
                <RoughNotation
                  type='circle'
                  color='#a7b5f3ff'
                  order='4'
                  className='italic'
                >
                  experimenting with new ideas,
                </RoughNotation>
              </p>

              <p className='mb-4 indent-8'>
                and turning concepts into working applications. &nbsp;
                <RoughNotation
                  type='underline'
                  color='#F472B6'
                  order='4'
                >
                  At my core, I’m curious, creative, 
                </RoughNotation>
                &nbsp; &nbsp;
                <RoughNotation
                  type='highlight'
                  color='#A5B4FC'
                  order='5'
                >
                  and always looking to improve my skills
                </RoughNotation>
                .
              </p>

              <p className='mb-4 indent-8'>
                At everything I do, I strive to &nbsp;
                <RoughNotation
                  type='circle'
                  color='#FB923C'
                  order='6'
                  className='font-semibold'
                >
                  stay curious
                </RoughNotation>
                &nbsp;.
              </p>
            </RoughNotationGroup>

            <div className='mt-6 w-full'>
              <p className='text-sm uppercase tracking-wide text-gray-500 mb-2'>
                Find me at:
              </p>
              <div className='flex flex-wrap gap-3'>
                <span className='bg-red-100 hover:bg-blue-200 text-blue-800 px-4 py-1.5 rounded-full text-sm transition'>
                  <Url href='https://www.linkedin.com/in/sakshi-pawar-44b454258/'>
                    LinkedIn
                  </Url>
                </span>

                <span className='bg-blue-100 hover:bg-gray-200 text-gray-800 px-4 py-1.5 rounded-full text-sm transition'>
                  <Url href='https://github.com/sakshipawar409'>
                    GitHub
                  </Url>
                </span>

                <span className='bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-4 py-1.5 rounded-full text-sm transition'>
                  <Url href='https://drive.google.com/file/d/1x5Po89Kb0FyvUDJaao9fUIcub7KzHcwf/view?usp=sharing'>
                    Resume
                  </Url>
                </span>
              </div>
            </div>
            <div className='bg-[#fbf5ef] flex items-center justify-center pl-8 pr-8 mt-8'>
              <div
                className="sticky-note bg-yellow-100 hover:bg-yellow-200 border border-yellow-300 shadow-md p-4 rounded-md max-w-xs cursor-pointer transition duration-200 mb-6"
                onClick={handleQuoteClick}
                title="Click me for a new quote!"
                style={{ fontSize: '1.5rem', minHeight: '4.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <p className="text-lg font-medium text-yellow-900">{quote}</p>
              </div>

              <div className='w-full max-w-4xl'>

              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default aboutMe;

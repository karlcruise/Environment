import { useState, useEffect, useRef } from 'react';
import './App.css';
import image1 from './assets/1.jpg';
import image2 from './assets/2.jpg';
import image3 from './assets/3.jpg';
import image4 from './assets/4.jpg';
import image5 from './assets/5.jpg';
import image6 from './assets/6.jpg';
import image7 from './assets/7.jpg';
import image8 from './assets/8.jpg';
import image9 from './assets/9.jpg';
import image10 from './assets/10.jpg';
import image11 from './assets/11.jpg';
import image12 from './assets/12.jpg';
import image13 from './assets/13.jpg';
import image14 from './assets/14.jpg';
import image15 from './assets/15.jpg';
import image16 from './assets/16.jpg';
import resume from '/res.pdf';
// Navigation bar
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);


  return (
    <header className="site-header">
      <nav className="navbar">
        <a className="navbar-brand" href="#home" onClick={closeMenu}>
          <h1 className="animated-text">
            {"GRAVUS".split("").map((letter, index) => (
              <span
                key={index}
                style={{ "--i": index }}
              >
                {letter}
              </span>
            ))}
          </h1>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >M
        </button>

        <div
          id="nav-links"
          className={`nav-links ${menuOpen ? 'opened' : ''}`}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>
    </header>
  );
}
// Titles
function App() {
  const [maskTriggered, setMaskTriggered] = useState(false);
  const contactRef = useRef(null);
  const aboutRef = useRef(null);
  const name = ["Starlit Isle", "BLAME!", "Bramfatura", "Custom m16", "Boat Trip", "Outpost", "Beyond The Sky", "History", "Tartarus", "Rainy day"]
  const number = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
  const links = [
    "https://www.artstation.com/artwork/L4zG9v",
    "https://www.artstation.com/artwork/G16E3a",
    "https://www.artstation.com/artwork/QxGR0E",
    "https://www.artstation.com/artwork/3E08Wv",
    "https://www.artstation.com/artwork/4N0on4",
    "https://www.artstation.com/artwork/nJ3PJ1",
    "https://www.artstation.com/artwork/rzJ5XJ",
    "https://www.artstation.com/artwork/bg9Axg",
    "https://www.artstation.com/artwork/xdAwBO",
    "https://www.artstation.com/artwork/3E5b1m",
    // Continue for the remaining artworks
  ];
  const images = [
    image1,
    image2,
    image7,
    image9,
    image14,
    image13,
    image12,
    image15,
    image8,
    image16
  ];
  const [current, setCurrent] = useState(0);



  ;

  // zz
  const experiences = [
    {
      date: "2022-2023",
      title: "Independent 3D Artist",
      company: "Freelance / Personal Projects",
      description: [
        "Developing 3D environments and visual assets.",
        "Mastering tools and forming effective workflow."
      ],
    },
    {
      date: "2023 - PRESENT",
      title: "Expanding portfolio",
      company: "Independent Projects",
      description: [
        "Exploring visual communication and motion graphics.",
        "Creating digital compositions and animated visuals."
      ],

    }
  ];





  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [images.length]);

  // func2

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (

    <>
      <Navbar />


      <main>

        <section id="home" className="page-section">
          <div className='filter'></div>

          <div className="slideshow">
            {images.map((image, index) => (
              <img
                key={image}
                className={current === index ? "active" : ""}
                src={image}
                alt="Environment artwork"
              />
            ))}
          </div>



          <div className='homecon'>
            <p className="eyebrow">3D ENVIRONMENT ARTIST</p>
            <h1 className='renown'>GRAVUS</h1>
            <p className="remark">Welcome! I creates 3D assets, environment art, video editing and vfx</p>
          </div>

        </section>
        <div className="carousel-text">
          <div className="carousel-track">
            {[1, 2, 3].map((item) => (
              <div className="belt-group" key={item}>
                <span>EDITING</span>
                <span>VFX</span>
                <span>BLENDER</span>
                <span>ASSETS</span>
                <span>TEXTURE</span>
                <span>GEOMETRY NODE</span>
              </div>
            ))}
          </div>
        </div>
        <section id="portfolio" className="work-section">
          <h2>Selected Work</h2>
          {/* gallary */}
          <div className="work-grid">
            {number.map((chicken, index) => (
              <div className="work-card" key={chicken}>

                <div className="work-image">
                  <a
                    href={links[index]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={images[index]} alt={name[index]} />
                  </a>

                </div>
                <span>Artwork {chicken} "{name[index]}"</span>
                <p>3D Environment</p>
              </div>
            ))}
          </div>
          <div className="about-wrapper" onMouseEnter={() => {
            if (!maskTriggered) {
              setMaskTriggered(true);
            }
          }}>
            <div className={`about-mask ${maskTriggered ? "active" : ""}`}></div>
            <div id="about" ref={aboutRef} className="about-me">
              <section id="experience" className="experience">

                <div className="experience-title">
                  <h2>WORK EXPERIENCE.</h2>
                  <span>MY PROFESSIONAL JOURNEY</span>
                </div>
                {/* zz */}
                <div className="experience-list">

                  {experiences.map((item, ind) => (
                    <div className="experience-item" key={ind}>

                      <div className="experience-date">
                        {item.date}
                      </div>

                      <div className="experience-info">

                        <h3>{item.title}</h3>
                        <span>{item.company}</span>

                        <ul>
                          {item.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>


                      </div>

                    </div>
                  ))}

                </div>

              </section>

              <div className="about-title">

                <h2>ABOUT ME.</h2>
                <span>GET TO KNOW THE ARTIST</span>
                <h2 class='tool-title'>SOFTWARE & TOOLS.</h2>
              </div>

              <div className="about-content">
                <h3 style={{ paddingTop: "60px" }} >Creating worlds beyond imagination.</h3>

                <p>
                  A 3D Environment Artist passionate about
                  creating immersive environments and bringing
                  imaginative worlds to life.
                </p>

                <p>
                  My work focuses on combining technology,
                  atmosphere, and storytelling to build
                  environments that feel unique and memorable.
                </p>

                <p>
                  My workflow often involves procedural modeling and texturing.
                  I'm adaptable in my approach and enjoy experimenting with different techniques and workflows to achieve the results I envision.
                </p>

                <p>
                  Most of my work is created from scratch, with little to no reliance on pre-made online assets
                  in order to have have creative control over the entire process, from initial concepts to the final render.
                </p>
                <h3 style={{ paddingTop: "60px" }}>3D & Environment</h3>
                <li>Blender</li>
                <li>Substance 3D</li>
                <h3 style={{ paddingTop: "20px" }}>Support & Post-production</h3>
                <li>Adobe After Effects</li>
                <li>Adobe Illustrator</li>
                <li>Html,css</li>
                <h3 style={{ paddingTop: "20px" }}>Currently Exploring</h3>
                <li>Unreal Engine</li>
                <li>Maya</li>


              </div>
              <a
                href='https://drive.google.com/file/d/1gLUV5vIbD9oiXOFSqE-OAdqxri-nbYPI/view?usp=sharing'
                target="_blank"
                rel="noopener noreferrer"
                className="resume-show"
              >
                VIEW RESUME ↗
              </a>
            </div>
          </div>
        </section>


        <section
          id="contact"
          className="gravus-reach"
        >
          <div
            ref={contactRef}
            className="gravus-mask"
          ></div>

          <div className="gravus-reach-heading">
            <h2>CONTACT.</h2>
            <span>LET'S GET IN TOUCH</span>
          </div>

          <div className="gravus-reach-layout">

            <div className="gravus-reach-intro">
              <h3>LET'S CREATE SOMETHING.</h3>
              <p>
                Have a project in mind, an opportunity,
                or simply want to connect?
                I'd be glad to hear from you.
              </p>
            </div>

            <div className="gravus-reach-info">

              <div className="gravus-reach-mail">
                <span>EMAIL</span>
                <a href="mailto:garvurslyinteresting@gmail.com">
                  garvurslyinteresting@gmail.com \
                </a>
              </div>

              <div className="gravus-reach-links">
                <a href="https://www.linkedin.com/in/carl-miller-6122512a1/"
                  target="_blank"
                  rel="noopener noreferrer">
                  LINKEDIN \
                </a>

                <a href="https://www.artstation.com/gravus"
                  target="_blank"
                  rel="noopener noreferrer">
                  ARTSTATION \
                </a>
              </div>

            </div>
          </div>

        </section>


        {/* <section id="portfolio" className="page-section">
          <h2>Portfolio</h2>
        </section>

        <section id="about" className="page-section">
          <h2>About</h2>
        </section>

        <section id="contact" className="page-section">
          <h2>Contact</h2>
        </section> */}
      </main >
    </>

  );
}



export default App;

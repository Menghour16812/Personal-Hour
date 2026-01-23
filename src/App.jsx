// src/App.jsx
import React, { useRef, useEffect, useState } from "react";

const HomeSection = React.forwardRef((props, ref) => (
  <section
    ref={ref}
    id="home"
    className="w-full flex justify-center py-10 md:py-20 px-4 scroll-mt-24 min-h-[90vh] items-center"
  >
    <div className="w-full max-w-4xl p-8 md:p-20 rounded-3xl bg-gradient-to-br from-purple-900 via-indigo-900 to-black shadow-2xl text-center border border-white/10">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 md:w-28 md:h-28 bg-gray-700 rounded-full border-4 border-indigo-500 overflow-hidden shadow-inner">
          <img
            src="/Personal.png"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
        Hi, I'm Menghour.
      </h1>
      <p className="text-lg md:text-2xl italic text-indigo-200 mb-6">
        Frontend Developer
      </p>
      <p className="text-base md:text-xl text-gray-300 mb-10 max-w-xl mx-auto">
        I'm always on the lookout for new technologies to master and problems to
        solve.
      </p>
      {/* <div className="flex justify-center gap-6">
        {['G', 'F', 'T'].map((icon) => (
          <a key={icon} href="#" className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-indigo-600 transition-all border border-white/20">
            {icon}
          </a>
          
        ))}
      </div> */}
      <div className="flex justify-center gap-6">
        {/* GitHub */}
        <a
          href="https://github.com/Menghour16812"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-indigo-600 transition-all border border-white/20"
          title="GitHub"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>

        {/* Facebook */}
        <a
          href="https://web.facebook.com/menghour.khon.71"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-indigo-600 transition-all border border-white/20"
          title="Facebook"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </a>

        {/* Telegram */}
        <a
          href="https://t.me/Hour_023"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-indigo-600 transition-all border border-white/20"
          title="Telegram"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.53.26l.21-3.05 5.54-5.01c.24-.21-.05-.33-.37-.12l-6.85 4.31-2.96-.93c-.64-.2-.65-.64.13-.95l11.55-4.45c.53-.2.99.12.87.97z" />
          </svg>
        </a>
      </div>
    </div>
  </section>
));

const AboutSection = React.forwardRef((props, ref) => (
  <section
    ref={ref}
    id="about"
    className="w-full flex flex-col items-center py-20 px-6 scroll-mt-24 max-w-5xl mx-auto"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
      About Me
    </h2>
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full max-w-[300px] aspect-[3/4] bg-gray-800 rounded-2xl flex items-center justify-center border border-gray-700 shadow-2xl overflow-hidden">
        <img
          src="/Personal.png"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 text-center md:text-left">
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          I am a Frontend Developer with a focus on building high-performance
          web applications. I leverage the power of{" "}
          <span className="text-indigo-400 font-medium">React</span> combined
          with the speed of{" "}
          <span className="text-indigo-400 font-medium">Tailwind CSS</span> for
          modern builds, while maintaining proficiency in{" "}
          <span className="text-indigo-400 font-medium">Bootstrap</span> for
          robust, enterprise-ready layouts. I specialize in modernizing UI
          architecture, bringing{" "}
          <span className="text-indigo-400">Tailwind CSS</span> to legacy
          <span className="text-indigo-400"> React</span> systems.
        </p>

        {/* <p className="text-lg text-gray-300 leading-relaxed">
          My expertise extends to backend integration with{" "}
          <span className="text-indigo-400 font-medium">Spring Boot</span> and
          exploring the frontier of{" "}
          <span className="text-indigo-400 font-medium">Blockchain</span> with
          <span className="text-indigo-400 font-medium"> Solidity</span>.
        </p> */}
      </div>
    </div>
  </section>
));

const ProjectsSection = React.forwardRef((props, ref) => {
  const ProjectCard = ({ title, subtitle, description, tags, imageSrc }) => (
    <div className="bg-[#1e232d] border border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col lg:flex-row items-center gap-8 mb-10 w-full group hover:border-indigo-500/50 transition-all">
      <div className="lg:w-1/2 order-2 lg:order-1">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm font-medium text-indigo-400 mb-4 uppercase tracking-wider">
          {subtitle}
        </p>
        <p className="text-gray-400 mb-6 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-indigo-500/10 text-xs font-bold text-indigo-300 px-3 py-1 rounded-md border border-indigo-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-1/2 h-56 md:h-72 bg-gray-800 rounded-xl overflow-hidden order-1 lg:order-2 border border-gray-700">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    </div>
  );

  return (
    <section
      ref={ref}
      id="projects"
      className="w-full flex flex-col items-center py-20 px-4 scroll-mt-24 max-w-6xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 tracking-tight">
        Technical Case Studies
      </h2>

      {/* Project 1 */}
      <ProjectCard
        title="SystemSchool"
        subtitle="Academic Management System"
        description="A comprehensive school management platform built for speed and scalability. Developed using React and Tailwind CSS to modernize traditional administrative workflows with a utility-first design approach."
        tags={["REACT", "TAILWIND CSS"]}
        imageSrc="/image1.png"
      />
    </section>
  );
});

const SkillsSection = React.forwardRef((props, ref) => {
  const skills = [
    // "Blockchain",
    // "Docker",
    // "Java",
    "JavaScript",
    // "Kubernetes",
    "Boostrap",
    // "PostgreSQL",
    "React",
    // "Solidity",
    // "Spring",
    // "TypeScript",
    "TailwindCSS",
  ];
  return (
    <section
      ref={ref}
      id="skills"
      className="w-full flex flex-col items-center py-20 px-4 scroll-mt-24 bg-black/20"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
        Skills
      </h2>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-[#242933] text-gray-300 px-5 py-2 rounded-lg text-sm md:text-base border border-gray-700 hover:scale-105 transition-transform cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
});

const ExperienceSection = React.forwardRef((props, ref) => {
  const TimelineItem = ({
    title,
    company,
    description,
    dateRange,
    position,
  }) => (
    <div
      className={`relative flex flex-col md:flex-row w-full mb-16 ${
        position === "left" ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Desktop Date */}
      <div className="hidden md:flex w-1/2 px-10 items-center">
        <span
          className={`text-indigo-400 font-mono text-sm tracking-[0.2em] uppercase ${
            position === "left" ? "text-left w-full" : "text-right w-full"
          }`}
        >
          {dateRange}
        </span>
      </div>

      {/* Timeline Line & Dot */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 hidden md:block"></div>
      <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-indigo-500 rounded-full -translate-x-1/2 mt-3 z-10 ring-4 ring-[#171A21]"></div>

      {/* Content Card */}
      <div className="w-full md:w-1/2 pl-8 md:px-10">
        <div className="group bg-[#1e232d]/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-indigo-500/50 transition-all duration-500">
          <span className="md:hidden text-indigo-400 font-mono text-xs font-bold tracking-widest block mb-3 uppercase">
            {dateRange}
          </span>

          {/* Main Title - Using Modern Bold Style */}
          <h4 className="text-2xl font-bold text-white tracking-tight mb-2 font-['Space_Grotesque']">
            {title}
          </h4>

          <p className="text-indigo-400 font-semibold text-xs mb-5 tracking-[0.15em] uppercase opacity-80">
            {company}
          </p>

          {/* Description - Using Clean Sans Style */}
          <p className="text-gray-400 text-base leading-relaxed font-['Inter']">
            {description}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={ref} className="py-24 bg-[#171A21] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter font-['Space_Grotesque']">
            <span className="text-indigo-500">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="w-full relative">
          <TimelineItem
            title="Advanced UI & Web3 Integration"
            company="The Specialized Phase"
            dateRange="Present"
            position="right"
            description="Deepening expertise in React state management and integrating Ethers.js for decentralized applications. Building custom design systems with Tailwind CSS."
          />
          <TimelineItem
            title="Framework Architecture"
            company="The Growth Phase"
            dateRange="Phase 02"
            position="left"
            description="Transitioned from static layouts to dynamic React applications. Mastered component lifecycles, hooks, and responsive styling."
          />
          <TimelineItem
            title="Core Engineering"
            company="The Foundation"
            dateRange="Phase 01"
            position="right"
            description="Mastered semantic HTML5, CSS Grid/Flexbox, and ES6+ JavaScript. Focused on writing clean, accessible, and performant code."
          />
        </div>
      </div>
    </section>
  );
});

const ContactSection = React.forwardRef((props, ref) => (
  <section
    ref={ref}
    id="contact"
    className="w-full flex flex-col items-center py-24 px-4 scroll-mt-24 bg-gradient-to-t from-black to-[#171A21]"
  >
    {/* Heading using Space Grotesque style */}
    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter font-['Space_Grotesque']">
      Contact <span className="text-indigo-500"> Me</span>
    </h2>

    <p className="text-gray-400 mb-12 text-center max-w-lg font-['Inter'] leading-relaxed">
      I am currently looking for new opportunities. Whether you have a question
      or just want to say hi, feel free to reach out at:
      <br />
      <a
        href="mailto:khonmenghour619@gmail.com"
        className="text-indigo-400 font-mono font-bold hover:text-indigo-300 transition-colors underline decoration-indigo-500/30 underline-offset-4"
      >
        khonmenghour619@gmail.com
      </a>
    </p>

    <form
      action=" https://personal-hour-444ieqr7i-menghours-projects-bce8f773.vercel.app/"
      method="POST"
      className="w-full max-w-xl space-y-4"
    >
      {/* Config */}
      <input type="hidden" name="_captcha" value="false" />
      <input
        type="hidden"
        name="_next"
        value="http://localhost:5173/thank-you"
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        required
        placeholder="Email Address"
        className="w-full p-4 rounded-xl"
      />

      {/* Message */}
      <textarea
        name="message"
        required
        rows="5"
        placeholder="Your Message"
        className="w-full p-4 rounded-xl resize-none text-gray-900"
      ></textarea>

      {/* Submit */}
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-all w-25"
      >
        Send Message
      </button>
    </form>
  </section>
));

// --- Main App ---

export default function App() {
  const sectionRefs = {
    Home: useRef(null),
    About: useRef(null),
    Projects: useRef(null),
    Skills: useRef(null),
    Experience: useRef(null),
    Contact: useRef(null),
  };

  const [activePage, setActivePage] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (const [name, ref] of Object.entries(sectionRefs)) {
        if (ref.current && ref.current.offsetTop <= scrollPosition) {
          setActivePage(name);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#171A21] text-gray-100 selection:bg-indigo-500/30">
      {/* Responsive Navbar */}
      <header className="fixed top-0 w-full z-50 px-4 py-6 flex justify-center pointer-events-none">
        <nav className="bg-[#1e232d]/80 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl pointer-events-auto max-w-full overflow-x-auto no-scrollbar">
          <ul className="flex items-center whitespace-nowrap">
            {Object.keys(sectionRefs).map((item) => (
              <li key={item}>
                <button
                  onClick={() =>
                    sectionRefs[item].current.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                    activePage === item
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <HomeSection ref={sectionRefs.Home} />
        <AboutSection ref={sectionRefs.About} />
        <ProjectsSection ref={sectionRefs.Projects} />
        <SkillsSection ref={sectionRefs.Skills} />
        <ExperienceSection ref={sectionRefs.Experience} />
        <ContactSection ref={sectionRefs.Contact} />
      </main>

      <footer className="py-10 text-center text-gray-600 text-sm border-t border-gray-900">
        © {new Date().getFullYear()} Menghour. Built with React & Tailwind.
      </footer>
    </div>
  );
}

export default function Portfolio() {
 const projects = [
  {
    title: 'Rust SQL Parser',
    desc: 'Rust-based SQL parser project featuring tokenizer logic, Pratt parsing concepts, SQL query handling, and structured syntax processing.',
  },
  {
    title: 'StudyFlow Task Manager',
    desc: 'Human-Computer Interaction project focused on usability, task organization, structured UI design, and user-friendly interaction systems.',
  },
  {
    title: 'Parking Reservation System',
    desc: 'Web-based parking reservation platform developed using HTML, CSS, and JavaScript with booking logic and authentication functionality.',
  },
  {
    title: 'Budget Tracker',
    desc: 'JavaScript-based budget tracking application designed for expense management, spending analysis, and financial organization.',
  },
  {
    title: 'JavaScript Movie Library',
    desc: 'Console-based movie management application supporting search, filtering, and modern JavaScript functionality.',
  },
  {
    title: 'Database & SQL Projects',
    desc: 'Database-focused academic and practical projects involving SQL systems, structured data management, and backend logic.',
  },
];

  const skills = [
    'JavaScript',
    'PHP',
    'SQL',
    'Rust',
    'Node.js',
    'Presentation Design',
    'Visual Storytelling',
    'Frontend Development',
    'Database Systems',
    'UI/UX Thinking',
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] text-white px-6 py-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-10 shadow-2xl border border-slate-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h1 className="text-5xl font-bold mb-4">George Tsertsvadze</h1>
              <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                Software Engineering Student • Presentation Designer • Technology & Innovation Enthusiast
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 min-w-[260px]">
              <h2 className="text-lg font-semibold mb-3 text-cyan-400">Portfolio Focus</h2>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• Frontend Development</li>
                <li>• Presentation Design</li>
                <li>• Visual Storytelling</li>
                <li>• Software Engineering</li>
                <li>• Business Communication</li>
              </ul>
            </div>
          </div>
        </div>

        <section className="mt-14 grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">About Me</h2>
            <p className="text-slate-300 leading-8 text-lg">
              I am a Software Engineering student at Vilnius University with strong interests in frontend development,
              technology, digital innovation, presentation design, and modern problem-solving. I enjoy combining
              technical knowledge with creativity to create visually engaging and strategically structured projects.
            </p>

            <p className="text-slate-300 leading-8 text-lg mt-6">
              My work combines software engineering, communication, business-style presentation design, and modern visual
              storytelling. I am highly motivated to continue improving both technical and creative skills while growing
              professionally in innovative and fast-moving environments.
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-slate-800 border border-slate-600 px-4 py-2 rounded-full text-sm text-slate-200 hover:border-cyan-400 transition"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Career Direction</h3>
              <p className="text-slate-300 leading-7">
                Focused on opportunities in software engineering, frontend development, presentation design, startups,
                visual communication, and innovative technology environments.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-4xl font-bold mb-8 text-cyan-400">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-slate-900 border border-slate-700 rounded-3xl p-7 hover:border-cyan-400 transition shadow-xl"
              >
                <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
                <p className="text-slate-300 leading-7">{project.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
  <h2 className="text-4xl font-bold mb-8 text-cyan-400">GitHub Portfolio</h2>

  <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-xl">
    <p className="text-slate-300 leading-8 text-lg">
      My GitHub portfolio includes software engineering projects focused on frontend development,
      backend systems, databases, Rust programming, JavaScript applications, and Human-Computer Interaction projects.
    </p>

    <div className="mt-6">
      <a
        href="https://github.com/Cercva1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-2xl font-semibold text-black"
      >
        View GitHub Profile
      </a>
    </div>
  </div>
</section>

        <section className="mt-14 bg-gradient-to-r from-cyan-900/30 to-slate-900 rounded-3xl p-10 border border-cyan-800 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">Presentation Design Portfolio</h2>

          <p className="text-slate-300 leading-8 text-lg max-w-4xl">
            My presentation portfolio focuses on modern visual storytelling, business-style communication,
            data visualization, and audience-focused design. Each presentation combines structured information,
            clean layouts, modern dark themes, and visually engaging slide experiences.
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
              <h3 className="font-semibold text-lg mb-2">Behavioral Finance</h3>
              <p className="text-slate-400 text-sm">Market psychology, charts, and business-style storytelling.</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
              <h3 className="font-semibold text-lg mb-2">Personal Finance</h3>
              <p className="text-slate-400 text-sm">Financial planning, structured data visualization, and modern design.</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
              <h3 className="font-semibold text-lg mb-2">Civil Law Analysis</h3>
              <p className="text-slate-400 text-sm">Comparative legal analysis with clean visual communication.</p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>George Tsertsvadze • Software Engineering Portfolio • Vilnius University</p>
        </footer>
      </div>
    </div>
  );
}

import './App.css'

const projects = [
	{
		title: 'AI Writing Companion',
		description:
			'A responsive web app that helps users brainstorm, rewrite, and polish content with real-time previews.',
		stack: ['React', 'Vite', 'Tailwind'],
		link: '#',
	},
	{
		title: 'Fintech Dashboard',
		description:
			'Interactive charts, budgets, and alerts with a smooth, data‑dense layout for power users.',
		stack: ['React', 'Chart.js', 'REST'],
		link: '#',
	},
	{
		title: 'Travel Planner',
		description:
			'Drag‑and‑drop itineraries, time‑zone aware scheduling, and shareable trips.',
		stack: ['React', 'DnD Kit', 'Maps'],
		link: '#',
	},
	{
		title: 'E‑commerce Studio',
		description:
			'Customizable storefront with product search, filters, and seamless checkout flow.',
		stack: ['React', 'Stripe', 'Node'],
		link: '#',
	},
	{
		title: 'Health Habit Tracker',
		description:
			'Daily check‑ins, streaks, and progress insights with a calming visual system.',
		stack: ['React', 'Supabase', 'Charts'],
		link: '#',
	},
	{
		title: 'Portfolio Builder',
		description:
			'A fast, clean site generator for creators with themes and deployment tips.',
		stack: ['React', 'Markdown', 'Vite'],
		link: '#',
	},
]

const skills = [
	'JavaScript',
	'TypeScript',
	'React',
	'Node.js',
	'REST APIs',
	'UI/UX',
	'PostgreSQL',
	'Supabase',
	'Git',
	'Testing',
]

export default function App() {
	return (
		<div className="page">
			<header className="hero">
				<nav className="nav">
					<span className="logo">DevPortfolio</span>
					<div className="nav-links">
						<a href="#projects">Projects</a>
						<a href="#about">About</a>
						<a href="#contact">Contact</a>
					</div>
					<a className="cta" href="#contact">
						Let’s build
					</a>
				</nav>

				<div className="hero-content">
					<div>
						<p className="eyebrow">Programmer · Frontend Specialist</p>
						<h1>
							Hi, I’m <span>Nicolás Vergara</span>.
							<br />I design and build high‑impact web experiences.
						</h1>
						<p className="lead">
							I craft fast, accessible, and elegant web products for startups and
							ambitious teams. Below are some of the webpages I’ve created.
						</p>
						<div className="hero-actions">
							<a className="primary" href="#projects">
								View Projects
							</a>
							<a className="ghost" href="#contact">
								Hire Me
							</a>
						</div>
						<div className="stats">
							<div>
								<strong>25+</strong>
								<span>Projects shipped</span>
							</div>
							<div>
								<strong>6</strong>
								<span>Years experience</span>
							</div>
							<div>
								<strong>12</strong>
								<span>Industries</span>
							</div>
						</div>
					</div>

					<div className="hero-card">
						<div className="glow" />
						<h3>Available for freelance</h3>
						<p>
							Let’s create a bold, modern website that stands out and converts.
						</p>
						<ul>
							<li>⚡ Fast load times</li>
							<li>🧩 Modular components</li>
							<li>🎯 Conversion‑focused</li>
						</ul>
						<button className="secondary">Book a call</button>
					</div>
				</div>
			</header>

			<main>
				<section id="projects" className="section">
					<div className="section-header">
						<h2>Featured Webpages</h2>
						<p>
							A curated selection of web experiences—crafted to be fast,
							responsive, and memorable.
						</p>
					</div>

					<div className="project-grid">
						{projects.map((project) => (
							<article key={project.title} className="card">
								<div className="card-top">
									<h3>{project.title}</h3>
									<a href={project.link} className="card-link">
										Live demo ↗
									</a>
								</div>
								<p>{project.description}</p>
								<div className="tags">
									{project.stack.map((item) => (
										<span key={item}>{item}</span>
									))}
								</div>
							</article>
						))}
					</div>
				</section>

				<section id="about" className="section about">
					<div>
						<h2>About</h2>
						<p>
							I’m a programmer focused on building clean, modern web products
							with React and a design‑first mindset. I specialize in fast UI,
							delightful animations, and high‑converting landing pages.
						</p>
						<p>
							From MVPs to production apps, I help teams ship polished interfaces
							that users love.
						</p>
					</div>
					<div className="skill-box">
						<h3>Core Skills</h3>
						<div className="skills">
							{skills.map((skill) => (
								<span key={skill}>{skill}</span>
							))}
						</div>
					</div>
				</section>

				<section id="contact" className="section contact">
					<div>
						<h2>Let’s build something great</h2>
						<p>
							Ready to launch your next product? I’m open to new opportunities
							and collaborations.
						</p>
					</div>
					<div className="contact-actions">
						<a className="primary" href="mailto:hello@alexrivera.dev">
							nicolas0vf@gmail.com
						</a>
						<a className="ghost" href="https://www.linkedin.com/in/nicolas0vf/" target="_blank" rel="noreferrer">
							LinkedIn
						</a>
						<a className="ghost" href="https://github.com/lezeto" target="_blank" rel="noreferrer">
							GitHub
						</a>
					</div>
				</section>
			</main>

			<footer className="footer">
				<span>© 2026 Nicolás Vergara. All rights reserved.</span>
				<span>Built with React + Vite</span>
			</footer>
		</div>
	)
}

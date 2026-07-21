import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillBadge } from "@/components/SkillBadge";
import { Link, useLocation } from "react-router-dom";
import { FileText, BookOpen, Mail, ArrowRight, Copy, Check } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import { useState, useEffect } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { SOCIALS, STATS, ADVANCED_PROJECTS, INTERMEDIATE_PROJECTS, BASIC_PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

const MORE_PROJECTS = [...INTERMEDIATE_PROJECTS, ...BASIC_PROJECTS];
const ALL_PROJECTS = [...ADVANCED_PROJECTS, ...MORE_PROJECTS];
const FILTER_TAGS = ["All", "React", "Next.js", "Python", "Node.js", "Tailwind"];

const Index = () => {
	const [copied, setCopied] = useState(false);
	const [activeFilter, setActiveFilter] = useState("All");
	const location = useLocation();

	const filteredAdvanced = activeFilter === "All"
		? ADVANCED_PROJECTS
		: ADVANCED_PROJECTS.filter(p => p.tags.includes(activeFilter));
	const filteredMore = activeFilter === "All"
		? MORE_PROJECTS
		: MORE_PROJECTS.filter(p => p.tags.includes(activeFilter));

	useEffect(() => {
		if (location.state && location.state.scrollTo) {
			const el = document.getElementById(location.state.scrollTo);
			if (el) {
				setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
			}
			window.history.replaceState({}, document.title);
		}
	}, [location]);

	const handleCopyEmail = () => {
		navigator.clipboard.writeText("guleriaashish85@gmail.com");
		setCopied(true);
		setTimeout(() => setCopied(false), 1200);
	};

	return (
		<main className="relative min-h-screen overflow-x-hidden">
			{/* Grid background — fixed and masked so it fades softly toward the edges */}
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 -z-10 bg-grid-light dark:bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]"
			/>
			<SEO
				title="Ashish Guleria | Software Engineer & Full Stack Developer"
				description="Portfolio of Ashish Guleria: Software Engineer & Full Stack Web Developer. Projects, about, contact, and blog."
				type="website"
			/>

			{/* Hero */}
			<section
				id="home"
				className="container relative mx-auto pb-24 pt-24 text-center"
			>
				{/* Aurora glow */}
				<div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[620px] max-w-5xl overflow-hidden">
					<div className="absolute left-1/4 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-[hsl(var(--brand))] opacity-20 blur-[100px] dark:opacity-30" />
					<div className="absolute right-1/4 top-0 h-72 w-72 translate-x-1/2 rounded-full bg-[hsl(var(--accent-start))] opacity-20 blur-[100px] dark:opacity-30" />
					<div className="absolute left-1/2 top-28 h-64 w-64 -translate-x-1/2 rounded-full bg-[hsl(var(--brand-2))] opacity-15 blur-[90px]" />
				</div>

				{/* Status Badge */}
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 backdrop-blur-sm"
				>
					<span className="relative flex h-2 w-2">
						<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
						<span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
					</span>
					<span className="font-mono text-xs text-primary/80">Available for new projects</span>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					className="mx-auto max-w-4xl"
				>
					<div className="group relative mb-10 inline-block">
						{/* Soft Glow */}
						<div className="absolute inset-0 scale-110 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"></div>
						<motion.div
							whileHover={{ scale: 1.02 }}
							transition={{ duration: 0.4 }}
							className="relative z-10"
						>
							<img
								src={avatar}
								alt="Portrait of Ashish Guleria"
								loading="eager"
								fetchPriority="high"
								decoding="async"
								className="h-56 w-56 rounded-full object-cover shadow-2xl ring-4 ring-background/50 sm:h-64 sm:w-64"
							/>
						</motion.div>
					</div>

					<h1 className="mb-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
						Hi, I'm{" "}
						<span className="animate-gradient-shift bg-[length:200%_auto] bg-gradient-to-r from-[hsl(var(--brand))] via-[hsl(var(--accent-start))] to-[hsl(var(--brand-2))] bg-clip-text text-transparent">
							Ashish Guleria
						</span>
					</h1>

					<p className="mx-auto mb-10 max-w-2xl text-xl font-light leading-relaxed text-muted-foreground sm:text-2xl">
						Software Engineer & Full Stack Web Developer crafting <span className="font-medium text-foreground">exceptional digital experiences</span> with precision and passion.
					</p>

					<div className="mb-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Button asChild variant="hero" size="lg" className="group h-12 rounded-full px-8 text-base">
							<a href="#projects">
								View Projects
								<ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
							</a>
						</Button>
						<Button asChild variant="outline" size="lg" className="h-12 rounded-full bg-background/50 px-8 text-base backdrop-blur-sm hover:bg-background/80">
							<a
								href="https://drive.google.com/file/d/1AfCCeVgSXvhjuefcNG3TWm5yYhpFj8uv/view"
								target="_blank"
								rel="noopener"
							>
								<FileText className="mr-2 size-4" />
								Download Resume
							</a>
						</Button>
						<Button asChild variant="ghost" size="lg" className="h-12 rounded-full px-6 text-base text-muted-foreground hover:text-primary">
							<a href="https://aashiishh.hashnode.dev/" target="_blank" rel="noopener noreferrer">
								<BookOpen className="mr-2 size-4" />
								Read the Blog
							</a>
						</Button>
					</div>

					<div className="mb-12 flex flex-wrap items-center justify-center gap-3">
						{SOCIALS.map((s) => (
							<Button
								asChild
								variant="ghost"
								size="icon"
								aria-label={s.label}
								title={s.label}
								className="h-12 w-12 rounded-full transition-colors hover:bg-primary/10 hover:text-primary"
								key={s.label}
							>
								<a href={s.href} target="_blank" rel="noopener">
									{s.icon}
								</a>
							</Button>
						))}
					</div>
				</motion.div>

				{/* Scroll Indicator */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1, duration: 1 }}
					className="absolute bottom-8 left-1/2 -translate-x-1/2"
				>
					<div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-muted-foreground/50 to-transparent"></div>
				</motion.div>
			</section>

			{/* Stats */}
			<section aria-label="At a glance" className="container mx-auto px-4 pb-8">
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.5, ease: "easeOut" }}
					className="mx-auto grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 shadow-elevated sm:grid-cols-4"
				>
					{STATS.map((s) => (
						<div key={s.label} className="bg-card/70 px-4 py-6 text-center backdrop-blur-sm">
							<div className="animate-gradient-shift bg-[length:200%_auto] bg-gradient-to-r from-[hsl(var(--brand))] to-[hsl(var(--accent-start))] bg-clip-text font-mono text-2xl font-bold text-transparent sm:text-3xl">
								{s.value}
							</div>
							<div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
								{s.label}
							</div>
						</div>
					))}
				</motion.div>
			</section>

			{/* Projects */}
			<section id="projects" className="container mx-auto px-4 py-16 md:py-24">
				<SectionHeading
					eyebrow="Selected Work"
					title="Featured Projects"
					description="A selection of my favorite work. Use the filters below to explore."
				/>

				<div className="mb-12 flex flex-wrap justify-center gap-3">
					{FILTER_TAGS.map(tag => (
						<Button
							key={tag}
							variant={activeFilter === tag ? "default" : "outline"}
							onClick={() => setActiveFilter(tag)}
							className="rounded-full transition-all duration-300"
							size="sm"
						>
							{tag}
						</Button>
					))}
				</div>

				{filteredAdvanced.length > 0 ? (
					<motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						<AnimatePresence mode="popLayout">
							{filteredAdvanced.map((proj) => (
								<motion.div
									key={proj.name}
									layout
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.9 }}
									transition={{ duration: 0.2 }}
								>
									<ProjectCard
										title={proj.name}
										description={proj.desc}
										tags={proj.tags}
										href={proj.url}
										demoUrl={proj.demoUrl}
										metrics={proj.metrics}
									/>
								</motion.div>
							))}
						</AnimatePresence>
					</motion.div>
				) : null}

				{filteredMore.length > 0 ? (
					<div className={filteredAdvanced.length > 0 ? "mt-16" : undefined}>
						<span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
							More Projects
						</span>
						<motion.div layout className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<AnimatePresence mode="popLayout">
								{filteredMore.map((proj) => (
									<motion.div
										key={proj.name}
										layout
										initial={{ opacity: 0, scale: 0.9 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.9 }}
										transition={{ duration: 0.2 }}
									>
										<ProjectCard
											title={proj.name}
											description={proj.desc}
											tags={proj.tags}
											href={proj.url}
											compact
										/>
									</motion.div>
								))}
							</AnimatePresence>
						</motion.div>
					</div>
				) : null}
			</section>

			{/* Skills */}
			<div className="border-y border-border/50 bg-card/30">
			<section id="skills" className="container mx-auto py-16 md:py-24">
				<SectionHeading
					eyebrow="Toolbox"
					title="Skills & Expertise"
					description="The languages, frameworks, and tools I reach for most."
				/>
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{SKILL_CATEGORIES.map((group, i) => (
						<motion.div
							key={group.category}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
							className="rounded-xl border border-border/80 bg-card/40 p-5 shadow-elevated"
						>
							<h3 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
								{group.category}
							</h3>
							<div className="flex flex-col gap-1">
								{group.skills.map((skill) => (
									<SkillBadge key={skill.name} name={skill.name} icon={skill.icon} />
								))}
							</div>
						</motion.div>
					))}
				</div>
			</section>
			</div>

			{/* About */}
			<section id="about" className="container mx-auto py-16 md:py-24">
				<div className="grid gap-12 md:grid-cols-3 md:items-center">
					<div className="md:col-span-2">
						<span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/70">Who I Am</span>
						<h2 className="mb-4 mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
							About Me
						</h2>
						<div className="max-w-prose space-y-4 leading-relaxed text-muted-foreground">
							<p>
								I'm a passionate Software Engineer and Full Stack Web Developer dedicated to building impactful, user-centric digital solutions. My journey spans a diverse range of projects, from performance-focused browser extensions to collaborative platforms and creative tools.
							</p>
							<p>
								I thrive on solving real-world problems with clean code and thoughtful design. Whether it's developing robust back-end systems or crafting beautiful, responsive UIs, I enjoy every step of the development process.
							</p>
							<p>
								My work blends technical expertise with creativity to deliver solutions that make a difference. I'm always eager to take on new challenges and contribute to projects that push the boundaries of what's possible on the web.
							</p>
						</div>
					</div>
					<div className="space-y-4 rounded-xl border border-border/80 bg-card/60 p-6 shadow-elevated">
						<h3 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Quick Facts</h3>
						<ul className="space-y-3 text-sm">
							<li className="flex items-center gap-2">
								<span className="w-20 font-semibold text-muted-foreground">Focus:</span>
								<span>Full Stack Development, UI/UX</span>
							</li>
							<li className="flex items-center gap-2">
								<span className="w-20 font-semibold text-muted-foreground">Stack:</span>
								<span>React, TS, Python, Tailwind</span>
							</li>
							<li className="flex items-center gap-2">
								<span className="w-20 font-semibold text-muted-foreground">Location:</span>
								<span>Remote</span>
							</li>
						</ul>
					</div>
				</div>
			</section>

			{/* Contact */}
			<div className="border-t border-border/50 bg-card/30">
			<section id="contact" className="container mx-auto py-16 text-center md:py-24">
				<SectionHeading
					eyebrow="Get In Touch"
					title="Let's Connect"
					description="Have a project in mind, or just want to say hi? I'd love to hear from you."
				/>
				<div className="mx-auto max-w-2xl rounded-2xl border border-border/80 bg-card/60 p-8 shadow-elevated backdrop-blur-sm sm:p-10">
					<div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
						<Mail className="size-6" />
					</div>

					<a
						href="mailto:guleriaashish85@gmail.com"
						className="cursor-pointer font-mono text-lg font-semibold underline-offset-4 transition-colors hover:text-primary hover:underline sm:text-xl"
						aria-label="Email Ashish Guleria"
						title="Copy email to clipboard"
						onClick={(e) => {
							e.preventDefault();
							handleCopyEmail();
						}}
					>
						{copied ? "Copied to clipboard!" : "guleriaashish85@gmail.com"}
					</a>

					<div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<Button asChild variant="hero" size="lg" className="h-11 rounded-full px-7">
							<a href="mailto:guleriaashish85@gmail.com" aria-label="Send an email">
								<Mail className="mr-2 size-4" />
								Email Me
							</a>
						</Button>
						<Button
							size="lg"
							variant="outline"
							onClick={handleCopyEmail}
							className="h-11 rounded-full px-7"
							aria-label="Copy email to clipboard"
							title="Copy email to clipboard"
						>
							{copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
							{copied ? "Copied" : "Copy Email"}
						</Button>
					</div>

					<div className="mt-8 flex items-center justify-center gap-2 border-t border-border/60 pt-6">
						{SOCIALS.map((s) => (
							<Button
								asChild
								variant="ghost"
								size="icon"
								aria-label={s.label}
								title={s.label}
								className="h-10 w-10 rounded-full transition-colors hover:bg-primary/10 hover:text-primary"
								key={s.label}
							>
								<a href={s.href} target="_blank" rel="noopener">
									{s.icon}
								</a>
							</Button>
						))}
					</div>

					<div className="mt-6 text-sm text-muted-foreground">
						I usually respond within 24 hours.
					</div>
				</div>
			</section>
			</div>

			<footer className="border-t py-8">
				<div className="container mx-auto flex items-center justify-between text-sm text-muted-foreground">
					<span>
						© {new Date().getFullYear()} Ashish Guleria. All rights reserved.
					</span>
					<div className="flex flex-wrap items-center gap-4">
						{SOCIALS.map((s) => (
							<a
								href={s.href}
								target="_blank"
								rel="noopener"
								aria-label={s.label}
								title={s.label}
								key={s.label}
								className="transition-colors hover:text-primary"
							>
								{s.icon}
							</a>
						))}
					</div>
				</div>
			</footer>
		</main>
	);
};

export default Index;

import React from "react";
import { resumeData } from "../utils/resumeData";
import { SiteHead } from "../utils/seo";
import Breadcrumb from "../components/shared/Breadcrumb";

const SectionTitle: React.FC<{ label: string }> = ({ label }) => (
	<h2 className="text-xs font-mono uppercase tracking-widest text-purple-400 border-b border-white/10 pb-2 mb-5">
		{label}
	</h2>
);

const Resume: React.FC = () => {
	const d = resumeData;

	return (
		<div className="pt-24 min-h-screen relative">
			<SiteHead
				title="Resume — Rishab Dugar"
				description={`Resume of Rishab Dugar: Software Engineer specializing in AI systems, automation infrastructure, and distributed backend services. ${d.lastUpdated}.`}
				path="/resume"
				type="profile"
			/>

			<div className="px-6 md:px-16 max-w-4xl mx-auto pb-24">
				<Breadcrumb
					items={[
						{ label: "rishab dugar", href: "/" },
						{ label: "resume" },
					]}
					className="mb-8"
				/>

				{/* Header */}
				<header className="mb-10">
					<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
						<div>
							<h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-2">
								{d.name}
							</h1>
							<p className="text-purple-400 font-mono text-sm uppercase tracking-wider">
								{d.tagline}
							</p>
						</div>
						<a
							href="/resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-500 text-white text-sm font-medium rounded-full hover:bg-purple-600 transition-colors shrink-0 self-start"
						>
							<span className="material-icons-outlined text-base">download</span>
							Download PDF
						</a>
					</div>

					<div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-sm text-gray-400 font-mono">
						<a href={`mailto:${d.email}`} className="hover:text-purple-400 transition-colors">
							{d.email}
						</a>
						<a href={`tel:${d.phone.replace(/\s/g, "")}`} className="hover:text-purple-400 transition-colors">
							{d.phone}
						</a>
						<a
							href={`https://${d.github}`}
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-purple-400 transition-colors"
						>
							{d.github}
						</a>
						<a
							href={`https://${d.linkedin}`}
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-purple-400 transition-colors"
						>
							{d.linkedin}
						</a>
					</div>
					<p className="text-xs text-gray-600 font-mono mt-3">
						Last updated: {d.lastUpdated}
					</p>
				</header>

				{/* Summary */}
				<section className="mb-10">
					<SectionTitle label="Summary" />
					<p className="text-gray-300 leading-relaxed">{d.summary}</p>
				</section>

				{/* Experience */}
				<section className="mb-10">
					<SectionTitle label="Experience" />
					<div className="space-y-8">
						{d.experience.map((exp) => (
							<div key={`${exp.company}-${exp.period}`}>
								<div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
									<h3 className="text-white font-semibold">
										{exp.role}{" "}
										<span className="text-purple-400 font-normal">
											·{" "}
											{exp.companyUrl ? (
												<a
													href={exp.companyUrl}
													target="_blank"
													rel="noopener noreferrer"
													className="hover:underline"
												>
													{exp.company}
												</a>
											) : (
												exp.company
											)}
										</span>
									</h3>
									<span className="text-gray-500 font-mono text-xs shrink-0">
										{exp.period} · {exp.location}
									</span>
								</div>
								<ul className="space-y-1.5 mt-2">
									{exp.bullets.map((bullet, i) => (
										<li key={i} className="text-gray-400 text-sm leading-relaxed flex gap-2">
											<span className="text-purple-500/60 mt-0.5 shrink-0">▸</span>
											<span>{bullet}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>

				{/* Projects */}
				<section className="mb-10">
					<SectionTitle label="Projects" />
					<div className="space-y-8">
						{d.projects.map((proj) => (
							<div key={proj.name}>
								<div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
									<h3 className="text-white font-semibold">
										{proj.name}
										{proj.url && (
											<a
												href={proj.url}
												target="_blank"
												rel="noopener noreferrer"
												className="text-purple-400 font-normal text-sm ml-2 hover:underline"
											>
												↗
											</a>
										)}
									</h3>
									<span className="text-gray-500 font-mono text-xs shrink-0">{proj.period}</span>
								</div>
								<ul className="space-y-1.5 mt-2">
									{proj.bullets.map((bullet, i) => (
										<li key={i} className="text-gray-400 text-sm leading-relaxed flex gap-2">
											<span className="text-purple-500/60 mt-0.5 shrink-0">▸</span>
											<span>{bullet}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>

				{/* Skills */}
				<section className="mb-10">
					<SectionTitle label="Technical Skills" />
					<div className="space-y-3">
						{d.skills.map((skill) => (
							<div key={skill.category} className="grid md:grid-cols-[180px_1fr] gap-1 md:gap-4">
								<span className="text-gray-500 font-mono text-xs uppercase tracking-wider pt-0.5">
									{skill.category}
								</span>
								<span className="text-gray-300 text-sm leading-relaxed">{skill.items}</span>
							</div>
						))}
					</div>
				</section>

				{/* Education */}
				<section className="mb-10">
					<SectionTitle label="Education" />
					<div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
						<h3 className="text-white font-semibold">{d.education.degree}</h3>
						<span className="text-gray-500 font-mono text-xs shrink-0">
							{d.education.period} · {d.education.location}
						</span>
					</div>
					<p className="text-purple-400 text-sm">{d.education.institution}</p>
					<p className="text-gray-500 font-mono text-xs mt-1">{d.education.cgpa}</p>
					<p className="text-gray-400 text-sm mt-2">
						<span className="text-gray-500 font-mono text-xs uppercase tracking-wider">
							Relevant coursework:{" "}
						</span>
						{d.education.coursework.join(", ")}
					</p>
				</section>

				{/* Languages */}
				<section>
					<SectionTitle label="Languages" />
					<p className="text-gray-300 text-sm">{d.languages.join(" · ")}</p>
				</section>
			</div>
		</div>
	);
};

export default Resume;

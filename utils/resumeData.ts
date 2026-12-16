export interface ResumeExperience {
	role: string;
	company: string;
	companyUrl?: string;
	location: string;
	period: string;
	bullets: string[];
}

export interface ResumeProject {
	name: string;
	url?: string;
	period: string;
	bullets: string[];
}

export interface ResumeData {
	name: string;
	tagline: string;
	email: string;
	phone: string;
	github: string;
	linkedin: string;
	summary: string;
	lastUpdated: string;
	education: {
		degree: string;
		institution: string;
		period: string;
		location: string;
		cgpa: string;
		coursework: string[];
	};
	experience: ResumeExperience[];
	projects: ResumeProject[];
	skills: { category: string; items: string }[];
	languages: string[];
}

export const resumeData: ResumeData = {
	name: "Rishab Dugar",
	tagline: "Engineer — AI Systems & Automation Infrastructure",
	email: "rishabdugar.work@gmail.com",
	phone: "+91 8696490950",
	github: "github.com/DugarRishab",
	linkedin: "linkedin.com/in/dugar-rishab",
	lastUpdated: "November 2026",
	summary:
		"Engineer focused on building AI-driven systems and automation infrastructure, with experience in multi-step workflow orchestration, agent-based architectures, and distributed backend services. Skilled in integrating LLM frameworks (LangChain, LangGraph) with production systems, and designing scalable pipelines that connect data, APIs, and user interfaces. Background in embedded systems and real-time communication provides a strong foundation for building efficient, system-level solutions.",
	education: {
		degree: "Bachelor of Technology in Electrical Engineering",
		institution: "Indian Institute of Engineering Science and Technology, Shibpur",
		period: "Dec 2021 – Jul 2025",
		location: "Howrah, India",
		cgpa: "CGPA: 7.95/10",
		coursework: [
			"Data Structures & Algorithms",
			"Embedded Systems",
			"Digital Signal Processing",
			"Computer Networks (applied via P2P systems)",
			"Data Mining",
		],
	},
	experience: [
		{
			role: "Software Engineer (Automation & Distributed Systems)",
			company: "ThoughtBins Technologies",
			companyUrl: "https://saas.bizz.thoughtbins.com",
			location: "Remote",
			period: "Aug 2025 – Present",
			bullets: [
				"Designed and operated multi-tenant AI-driven automation systems for sales, HR, and CRM workflows",
				"Built stateful, long-running agent pipelines using orchestration frameworks (LangChain, LangGraph, N8N)",
				"Implemented fault-tolerant workflow execution with retry, recovery, and state persistence mechanisms",
				"Integrated LLM-based decision layers into production systems for automated task execution and data processing",
				"Connected APIs, databases, and external services into unified automation pipelines across clients",
			],
		},
		{
			role: "Software Developer (Contractual)",
			company: "Marrfa",
			companyUrl: "https://www.marrfa.com/",
			location: "Dubai, UAE · Remote",
			period: "Oct 2024 – Dec 2024",
			bullets: [
				"Built and deployed a production full-stack platform for real-estate investment management with multi-level RBAC",
				"Implemented authentication, content management, and cloud deployment on AWS",
				"Worked closely with stakeholders to iterate on product requirements to deliver features end-to-end",
			],
		},
		{
			role: "Software Developer Intern",
			company: "KronML Inc.",
			companyUrl: "https://kronml.com/",
			location: "SF, USA · Remote",
			period: "Jun 2024 – Aug 2024",
			bullets: [
				"Improved performance and deployment reliability of a React-based AI platform used by production users",
				"Introduced NGINX reverse proxying and caching, reducing API response latency and backend load",
				"Containerized application deployment and enabled scalable rollout using Docker and Kubernetes",
				"Collaborated with backend teams to diagnose performance bottlenecks and deployment issues",
			],
		},
		{
			role: "Software Developer (Contractual)",
			company: "Good Times Vacation",
			companyUrl: "https://goodtimesvacation.com/",
			location: "Kolkata, India",
			period: "Jul 2023 – Dec 2023",
			bullets: [
				"Built backend services for payments, email automation, and role-based access control",
				"Integrated third-party payment and authentication providers into a production system",
				"Designed REST APIs consumed by frontend and operational tooling",
			],
		},
	],
	projects: [
		{
			name: "BIZZ — AI-Native Enterprise ERP Platform",
			url: "https://saas.bizz.thoughtbins.com",
			period: "Sep 2026 – Present",
			bullets: [
				"Architected a modular enterprise ERP comprising 9 interconnected business applications, unified by a shared backend and independently licensable modules",
				"Designed an AI-native architecture integrating intelligent agents, LLM-powered workflows, contextual business-data retrieval, and AI-assisted process automation across enterprise operations",
				"Engineered a six-layer authorization framework covering tenant isolation, doctype reachability, row-level scoping, record-level validation, action authorization, and field-level permissions",
				"Implemented granular access governance combining RBAC, contextual permissions, scoped cross-module projections, ESS, document sharing, and defense-in-depth IDOR protection",
			],
		},
		{
			name: "Tangle/DAG Consensus Simulator",
			url: "https://github.com/DugarRishab/tangle-sg-v2",
			period: "Jul 2024 – Jul 2025",
			bullets: [
				"Built a distributed Tangle/DAG consensus simulator using Node.js, PostgreSQL, Redis and Docker, implementing MCMC tip selection, BFT-style voting, trust-weighted finalization and Ed25519-signed transactions",
				"Modeled Byzantine attacks including double-spending, parasite chains and collusion, developing cryptographic evidence-based detection, accusation voting and trust-penalty mechanisms",
				"Engineered a reproducible experiment platform with automated orchestration, concurrency management and telemetry validation, executing 10,000+ controlled simulations across network topologies and adversarial workloads",
				"Conducted statistical protocol analysis for an IEEE-format manuscript, validating finalization limits, gossip propagation behavior and equivalence claims using TOST testing",
			],
		},
	],
	skills: [
		{ category: "Programming", items: "JavaScript (Node.js), Python, C/C++, SQL" },
		{ category: "Backend & Systems", items: "REST APIs, WebSockets, authentication, state management, fault-tolerant services" },
		{ category: "Cloud & DevOps", items: "N8N, NGINX, Docker, Kubernetes (KIND), AWS (EC2, S3, RDS), CI/CD, Linux" },
		{
			category: "AI Systems & Orchestration",
			items: "LangChain, LangGraph, MCP (Model Context Protocol), agent-based workflows, tool chaining, multi-step reasoning pipelines, prompt engineering, automation systems (N8N), voice-enabled workflows, conversational UI systems, interactive agent dashboards, Claude Code",
		},
		{ category: "Database", items: "MySQL, PostgreSQL, MongoDB" },
		{ category: "Frontend", items: "React, Next.js, Redux, HTML/CSS" },
	],
	languages: ["English", "Hindi", "Bengali"],
};

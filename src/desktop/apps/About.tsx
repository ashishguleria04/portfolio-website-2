import avatar from "@/assets/avatar.webp";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import { useWindowActions } from "../windows";
import { Btn } from "./parts";

const SPECS = [
	["Works on", "Ingestion pipelines, backend data systems, analytics"],
	["Languages", "Go, Python, TypeScript, C++"],
	["Degree", `${EDUCATION.degree}, ${EDUCATION.period}`],
	["Based in", PROFILE.location],
];

export function About() {
	const { open } = useWindowActions();
	return (
		<div className="flex h-full gap-8 overflow-y-auto p-7 max-md:flex-col max-md:gap-5 max-md:p-5 md:items-center">
			<img src={avatar} alt="Portrait of Ashish Guleria" width={190} height={190} className="size-[190px] shrink-0 rounded-full object-cover max-md:size-32" />
			<div className="min-w-0">
				<h3 className="text-[32px] font-bold leading-tight tracking-tight">{PROFILE.name}</h3>
				<p className="text-[15px] text-muted-foreground">{PROFILE.role} at {PROFILE.company}</p>
				<p className="mt-3 text-[13.5px] leading-relaxed">{PROFILE.summary}</p>
				<dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px]">
					{SPECS.map(([k, v]) => (
						<div key={k} className="contents">
							<dt className="text-right font-medium">{k}</dt>
							<dd className="text-muted-foreground">{v}</dd>
						</div>
					))}
				</dl>
				<div className="mt-5 flex flex-wrap gap-2">
					<Btn variant="primary" onClick={() => open("projects")}>See projects</Btn>
					<Btn onClick={() => open("resume")}>Open resume</Btn>
					<Btn onClick={() => open("contact")}>Get in touch</Btn>
				</div>
			</div>
		</div>
	);
}

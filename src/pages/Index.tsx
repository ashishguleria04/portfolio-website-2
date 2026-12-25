import { SEO } from "@/components/SEO";
import { Desktop } from "@/desktop/Desktop";

const Index = () => (
	<>
		<SEO
			title="Ashish Guleria | Software Engineer"
			description="Ashish Guleria is a software engineer at Maropost building data ingestion pipelines and analytics backends in Go and Python."
		/>
		<Desktop />
	</>
);

export default Index;

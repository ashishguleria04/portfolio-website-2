import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { GridHero } from "@/site/bits";

const NotFound = () => (
	<>
		<SEO title="Page not found | Ashish Guleria" />
		<GridHero title="4_0_4"><p>This page doesn't exist. <Link to="/" className="underline underline-offset-4">Go home</Link></p></GridHero>
	</>
);

export default NotFound;

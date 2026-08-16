export const codeSnippets = [
  `$ npm run dev
> portfolio@0.1.0 dev
> next dev --turbopack

  ▲ Next.js 16.2.6
  - Local: http://localhost:3000

 ✓ Ready in 1.2s`,

  `export default function Portfolio() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Timeline />
      <Projects />
    </main>
  );
}`,

  `const useGitHubStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then(setStats);
  }, []);

  return stats;
};`,

  `type Project = {
  id: string;
  title: string;
  stack: string[];
  href: string;
};

const projects: Project[] = [
  { id: "01", title: "Console UI", stack: ["React", "SCSS"] },
];`,

  `$ git log --oneline -5
a1b2c3d feat: timeline animations
e4f5g6h fix: responsive console grid
i7j8k9l chore: upgrade next 16
l0m1n2o style: orange accent tokens
p3q4r5s init: portfolio scaffold`,

  `interface TimelineEntry {
  year: number;
  role: string;
  company: string;
  highlights: string[];
}

const timeline: TimelineEntry[] = [
  { year: 2024, role: "Frontend", company: "..." },
];`,

  `async function getStats(username: string) {
  const res = await fetch(
    \`https://api.github.com/users/\${username}\`
  );

  if (!res.ok) throw new Error("GitHub API failed");
  return res.json();
}`,

  `$ pnpm build
▲ Next.js 16.2.6
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (4/4)
✓ Finalizing page optimization`,

  `"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function useReveal(scope: RefObject<HTMLElement>) {
  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 24 });
  }, [scope]);
}`,

  `const messages = {
  en: { aboutMe: ["Hello, I'm Jakub."] },
  pl: { aboutMe: ["Cześć, jestem Jakub."] },
} satisfies Record<Locale, Messages>;`,

  `$ curl -I https://jakubkorytko.dev
HTTP/2 200
content-type: text/html; charset=utf-8
cache-control: public, max-age=3600
x-powered-by: Next.js`,

  `@theme inline {
  --primary: #ffab6e;
  --primary-bold: #d55900;
  --bg-black-400: rgba(0, 0, 0, 0.2);
}`,
];

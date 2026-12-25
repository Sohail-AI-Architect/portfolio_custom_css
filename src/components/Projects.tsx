import React from "react";
import Card, { type CardSize } from "./Card";
import Heading from "./Heading";
import "../app/styles/projects.css";

type Project = {
  title: string;
  desc: string;
  img: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
};

// Repositories and live deployments were verified on December 25, 2026.
const projects: Project[] = [
  {
    title: "Customer Success Digital FTE",
    desc: "Event-driven, omnichannel AI customer-support backend for Web, Gmail, and WhatsApp — FastAPI intake, PostgreSQL + pgvector RAG, Kafka workers, and OpenAI-compatible tool-calling agents.",
    img: "/projects/customer-success-fte.jpg",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "Kafka", "RAG"],
    repoUrl: "https://github.com/Sohail-AI-Architect/hackathon-5",
  },
  {
    title: "AetherChat",
    desc: "Full-stack AI assistant with token-by-token streaming, Markdown replies, and automatic Groq-to-Gemini fallback so conversations stay resilient when a provider fails.",
    img: "/projects/aetherchat.jpg",
    tags: ["Next.js", "FastAPI", "Groq", "Gemini"],
    repoUrl: "https://github.com/Sohail-AI-Architect/fast-api-chatbot",
    demoUrl: "https://aetherchat-beta.vercel.app",
  },
  {
    title: "Connect Agent MCP Server",
    desc: "Python reference client that connects an OpenAI Agents SDK agent to an external MCP server over Streamable HTTP, with runtime prompt fetching and context-aware tool filtering.",
    img: "/projects/connect-agent-mcp-server.jpg",
    tags: ["Python", "MCP", "OpenAI Agents SDK", "Gemini"],
    repoUrl: "https://github.com/Sohail-AI-Architect/connect_agent_mcp_server",
  },
  {
    title: "TaskFlow",
    desc: "AI-powered todo workspace with task CRUD, a progress dashboard, and a natural-language chat assistant that helps plan and manage work from one calm interface.",
    img: "/projects/taskflow.jpg",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    repoUrl: "https://github.com/Sohail-AI-Architect/hackathon-2-todo-app",
    demoUrl: "https://hackathon-2-todo-app-six.vercel.app",
  },
  {
    title: "PlantAI",
    desc: "Photo-based plant identification through Pl@ntNet with practical care guidance, Supabase authentication, saved plants, and a personal dashboard.",
    img: "/projects/plantai.jpg",
    tags: ["Next.js", "TypeScript", "Supabase", "Pl@ntNet"],
    repoUrl: "https://github.com/Sohail-AI-Architect/PlantAI",
    demoUrl: "https://strong-mochi-e3869f.netlify.app",
  },
  {
    title: "Zyentic Luxury Storefront",
    desc: "Full-stack luxury storefront with an editorial React interface, JWT auth, seeded catalog, inquiries, newsletter signup, and server-priced orders on FastAPI and SQLite.",
    img: "/projects/zyentic.jpg",
    tags: ["React 19", "TanStack Start", "FastAPI", "SQLite", "JWT"],
    repoUrl: "https://github.com/Sohail-AI-Architect/zentic-luxury-canvas",
    demoUrl: "https://zentic-luxury-canvas.vercel.app",
  },
];

const getCardSize = (index: number): CardSize => {
  if (index === 0) return "wide";
  if (index === 1) return "featured";
  return "tile";
};

const Projects = () => {
  return (
    <section id="projects" className="section-shell projects-section">
      <Heading
        eyebrow="02 — Selected Work"
        title="Featured Projects"
        description="Six verified AI, MCP, and full-stack builds. Each card links to its own public repository, with a live demo only where a deployment has been verified."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Card
            key={project.repoUrl}
            title={project.title}
            desc={project.desc}
            img={project.img}
            tags={project.tags}
            repoUrl={project.repoUrl}
            demoUrl={project.demoUrl}
            size={getCardSize(index)}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;

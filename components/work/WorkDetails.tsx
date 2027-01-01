
"use client";

import { Project } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

type Props = {
  project: Project;
};

export default function WorkDetails({ project }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const goToSection = (id: string) => {
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <section className="px-6 md:px-20 lg:px-40 pt-32 pb-20">

      {/* Back Button */}
      <button onClick={() => goToSection("home")}className="flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8">
        <ArrowLeft size={18} />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-black/10 text-sm text-muted">
            {project.category}
          </span>

          <span className="px-3 py-1 rounded-full bg-black/10 text-sm text-muted capitalize">
            {project.status}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
          {project.title}
        </h1>

        <p className="text-lg text-muted max-w-3xl">
          {project.shortDesc}
        </p>
      </div>

      {/* Project Images */}
      {project.images.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {project.images.map((img) => (
            <div
              key={img}
              className="relative h-60 md:h-72 rounded-xl overflow-hidden group"
            >
              <img
                src={img}
                alt={`${project.title} screenshot`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      )}

      {/* Description */}
      <div className="mb-12 max-w-4xl">
        <h2 className="font-semibold text-xl mb-4">
          About the Project
        </h2>

        <p className="text-base md:text-lg text-foreground leading-8">
          {project.description}
        </p>
      </div>

      {/* Tech Stack */}
      <div className="mb-12">
        <h2 className="font-semibold text-xl mb-4">
          Technologies Used
        </h2>

        <div className="flex flex-wrap gap-3">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="px-4 py-2 rounded-full bg-black/10 text-sm text-foreground"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="mb-12">
        <h2 className="font-semibold text-xl mb-4">
          Key Features
        </h2>

        <ul className="list-disc pl-6 space-y-3 text-muted leading-7">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      {/* Project Links */}
      <div className="flex flex-wrap gap-4">

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 font-semibold rounded-lg bg-primary text-muted hover:opacity-90 transition"
          >
            <ExternalLink size={18} />
            View Live Project
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-foreground hover:bg-black/5 transition"
          >
            <Github size={18} />
            View Source Code
          </a>
        )}

      </div>

    </section>
  );
}

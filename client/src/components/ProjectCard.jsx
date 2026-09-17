import {
  ExternalLink,
  GlobeIcon,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function ProjectCard({ project }) {
  return (
    <article className="group h-full flex flex-col border border-white/[0.08] bg-[#0D0F12]/80 overflow-hidden transition-all duration-500 hover:border-white/[0.16]">

      {/* =========================================================
          PROJECT IMAGE
      ========================================================= */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.08] bg-[#090A0C]">

        {project.image ? (
          <>
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale-[15%] opacity-85 group-hover:opacity-100 group-hover:scale-[1.025] transition-all duration-700"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12]/40 via-transparent to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-700">

            <Layers3
              size={28}
              strokeWidth={1.2}
              className="mb-3"
            />

            <span className="text-[9px] uppercase tracking-[0.2em]">
              No preview
            </span>

          </div>
        )}

        {/* Project index */}
        <div className="absolute top-4 left-4">

          <span className="inline-flex items-center justify-center min-w-8 h-7 px-2 border border-white/[0.12] bg-[#070809]/75 backdrop-blur-md text-[9px] tracking-[0.15em] text-gray-400">
            PROJECT
          </span>

        </div>

      </div>


      {/* =========================================================
          CONTENT
      ========================================================= */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">

        {/* TITLE */}
        <div className="flex items-start justify-between gap-4">

          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.035em] text-white break-words">
            {project.title}
          </h2>

          <ArrowUpRight
            size={17}
            className="shrink-0 mt-1 text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
          />

        </div>


        {/* DESCRIPTION */}
        {project.description && (
          <p className="mt-3 text-sm text-gray-500 leading-6 line-clamp-4">
            {project.description}
          </p>
        )}


        {/* =======================================================
            TECH STACK
        ======================================================= */}
        {project.techStack?.length > 0 && (
          <div className="mt-6">

            <div className="flex items-center gap-2 mb-3">

              <span className="w-4 h-px bg-blue-500/70" />

              <span className="text-[8px] uppercase tracking-[0.25em] text-gray-700">
                Stack
              </span>

            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2">

              {project.techStack.slice(0, 6).map((tech, i) => (
                <span
                  key={i}
                  className="text-[10px] sm:text-[11px] text-gray-500"
                >
                  {tech}
                </span>
              ))}

              {project.techStack.length > 6 && (
                <span className="text-[10px] sm:text-[11px] text-gray-700">
                  +{project.techStack.length - 6}
                </span>
              )}

            </div>

          </div>
        )}


        {/* =======================================================
            LINKS
        ======================================================= */}
        <div className="mt-auto pt-7 flex items-center gap-2">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 h-9 px-3 border border-white/[0.08] bg-white/[0.015] text-gray-500 hover:text-white hover:border-white/[0.16] hover:bg-white/[0.035] text-[11px] transition-all duration-300"
            >
              <FaGithub
                size={14}
                className="text-gray-600 group-hover/link:text-white transition-colors"
              />

              <span>Source</span>

              <ArrowUpRight
                size={11}
                className="text-gray-700 group-hover/link:text-blue-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
              />
            </a>
          )}

          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 h-9 px-3 bg-blue-500 hover:bg-blue-400 text-white text-[11px] transition-all duration-300"
            >
              <GlobeIcon size={14} />

              <span>Live site</span>

              <ArrowUpRight
                size={11}
                className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
              />
            </a>
          )}

          {project.linkedin && (
            <a
              href={project.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="group/link w-9 h-9 border border-white/[0.08] flex items-center justify-center text-gray-600 hover:text-blue-400 hover:border-blue-500/20 transition-all duration-300"
            >
              <FaLinkedin size={14} />
            </a>
          )}

        </div>

      </div>

    </article>
  );
}
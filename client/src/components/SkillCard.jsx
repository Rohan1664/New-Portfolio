import { Code2, ArrowUpRight } from "lucide-react";

export default function SkillCard({ skill }) {
  return (
    <article className="group relative h-full min-h-[190px] border border-white/[0.08] bg-[#0D0F12]/80 p-5 sm:p-6 overflow-hidden transition-all duration-500 hover:border-white/[0.16]">

      {/* Subtle hover glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/[0.035] blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* ================= HEADER ================= */}
      <div className="relative flex items-start justify-between gap-5">

        <div className="min-w-0 flex-1">

          {/* LABEL */}
          <div className="flex items-center gap-2 mb-5">

            <span className="w-5 h-px bg-blue-500/70" />

            <span className="text-[8px] uppercase tracking-[0.25em] text-gray-700">
              Skill
            </span>

          </div>

          {/* NAME */}
          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.035em] text-white break-words">
            {skill.name}
          </h2>

        </div>

        {/* ICON */}
        <div className="relative w-9 h-9 border border-white/[0.08] flex items-center justify-center shrink-0 text-gray-600 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all duration-300">

          <Code2
            size={16}
            strokeWidth={1.5}
          />

        </div>

      </div>


      {/* ================= DESCRIPTION ================= */}
      <p className="relative mt-5 text-sm text-gray-500 leading-6 break-words line-clamp-3">
        {skill.description || "No description available"}
      </p>


      {/* ================= BOTTOM ================= */}
      <div className="relative flex items-center justify-between mt-7 pt-4 border-t border-white/[0.06]">

        <span className="text-[9px] uppercase tracking-[0.2em] text-gray-700">
          Technical
        </span>

        <ArrowUpRight
          size={14}
          className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
        />

      </div>

    </article>
  );
}
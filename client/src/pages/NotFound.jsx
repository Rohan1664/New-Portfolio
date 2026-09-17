import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-screen bg-[#070809] text-white flex items-center justify-center px-5 sm:px-8 overflow-hidden">

      {/* Subtle Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
          maskImage:
            "radial-gradient(circle at center, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 30%, transparent 80%)",
        }}
      />

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/[0.035] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl">

        {/* Top Label */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="w-8 h-px bg-blue-500" />

          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-600">
            Error — 404
          </span>

          <span className="w-8 h-px bg-blue-500" />
        </div>

        {/* Main */}
        <div className="text-center">

          {/* Technical Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 border border-white/[0.08] bg-white/[0.02] flex items-center justify-center">
              <Terminal
                size={21}
                strokeWidth={1.5}
                className="text-blue-400"
              />
            </div>
          </div>

          {/* 404 */}
          <h1 className="text-[100px] sm:text-[140px] md:text-[180px] font-semibold tracking-[-0.08em] leading-[0.75] text-white">
            404
          </h1>

          {/* Heading */}
          <h2 className="mt-12 text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.03em]">
            This page doesn't exist.
          </h2>

          <p className="max-w-lg mx-auto mt-5 text-sm sm:text-base text-gray-500 leading-7">
            The route you're looking for may have been moved,
            removed, or never existed in the first place.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">

            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-3 h-11 px-5 bg-blue-500 hover:bg-blue-400 text-white text-sm font-medium transition-all duration-300"
            >
              <ArrowLeft
                size={15}
                className="group-hover:-translate-x-1 transition-transform"
              />

              Back to home
            </Link>

            <Link
              to="/projects"
              className="group inline-flex items-center justify-center gap-3 h-11 px-5 border border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.16] text-gray-400 hover:text-white text-sm transition-all duration-300"
            >
              Explore projects

              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>

          </div>
        </div>

        {/* Bottom Status */}
        <div className="mt-16 pt-6 border-t border-white/[0.06]">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[9px] uppercase tracking-[0.2em] text-gray-700">

            <span>
              Route unavailable
            </span>

            <div className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-blue-500" />
              <span>System online</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
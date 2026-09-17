import { Link } from "react-router-dom";
import { useContext } from "react";

import { ProfileContext } from "../context/ProfileContext";

import {
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  const { profile } = useContext(ProfileContext);

  const name = profile?.name || "Your Name";

  const bio =
    typeof profile?.bio === "string" && profile.bio.trim()
      ? profile.bio.trim()
      : "Full-Stack Developer building modern, scalable and thoughtful web experiences.";

  return (
    <footer className="relative bg-transparent text-white">

      {/* TOP DIVIDER */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="border-t border-white/[0.08]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* ================= MAIN ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.8fr_1fr] gap-12 lg:gap-16 py-14 sm:py-16">

          {/* ================= BRAND ================= */}
          <div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-px bg-blue-500" />

              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-600">
                Portfolio
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.04em] break-words">
              {name}
            </h2>

            <p className="mt-4 max-w-md text-sm text-gray-500 leading-7">
              {bio}
            </p>

            {/* SOCIAL */}
            {(profile?.github || profile?.linkedin) && (
              <div className="flex items-center gap-2 mt-7">

                {profile?.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="group relative w-10 h-10 border border-white/[0.08] bg-white/[0.015] flex items-center justify-center text-gray-500 hover:text-white hover:border-white/[0.18] hover:bg-white/[0.03] transition-all duration-300"
                  >
                    <FaGithub size={16} />

                    <ArrowUpRight
                      size={8}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                )}

                {profile?.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="group relative w-10 h-10 border border-white/[0.08] bg-white/[0.015] flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all duration-300"
                  >
                    <FaLinkedin size={16} />

                    <ArrowUpRight
                      size={8}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                )}

              </div>
            )}

          </div>

          {/* ================= NAVIGATION ================= */}
          <div>

            <p className="text-[9px] uppercase tracking-[0.25em] text-gray-600 mb-6">
              Navigate
            </p>

            <nav className="flex flex-col">

              <Link
                to="/"
                className="group flex items-center justify-between py-2.5 border-b border-white/[0.05] text-sm text-gray-500 hover:text-white transition-colors"
              >
                <span>Home</span>

                <ArrowUpRight
                  size={13}
                  className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>

              <Link
                to="/about"
                className="group flex items-center justify-between py-2.5 border-b border-white/[0.05] text-sm text-gray-500 hover:text-white transition-colors"
              >
                <span>About</span>

                <ArrowUpRight
                  size={13}
                  className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>

              <Link
                to="/projects"
                className="group flex items-center justify-between py-2.5 border-b border-white/[0.05] text-sm text-gray-500 hover:text-white transition-colors"
              >
                <span>Projects</span>

                <ArrowUpRight
                  size={13}
                  className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>

              <Link
                to="/skills"
                className="group flex items-center justify-between py-2.5 border-b border-white/[0.05] text-sm text-gray-500 hover:text-white transition-colors"
              >
                <span>Skills</span>

                <ArrowUpRight
                  size={13}
                  className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>

              <Link
                to="/contact"
                className="group flex items-center justify-between py-2.5 text-sm text-gray-500 hover:text-white transition-colors"
              >
                <span>Contact</span>

                <ArrowUpRight
                  size={13}
                  className="text-gray-700 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>

            </nav>

          </div>

          {/* ================= CONTACT ================= */}
          <div>

            <p className="text-[9px] uppercase tracking-[0.25em] text-gray-600 mb-6">
              Get in touch
            </p>

            <div className="space-y-3">

              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-3"
                >
                  <div className="w-8 h-8 border border-white/[0.08] flex items-center justify-center shrink-0">
                    <Mail
                      size={14}
                      className="text-gray-600 group-hover:text-blue-400 transition-colors"
                    />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-gray-700 mb-1">
                      Email
                    </p>

                    <p className="text-xs sm:text-sm text-gray-500 group-hover:text-white break-all transition-colors">
                      {profile.email}
                    </p>
                  </div>
                </a>
              )}

              {profile?.mobile && (
                <a
                  href={`tel:${profile.mobile}`}
                  className="group flex items-start gap-3"
                >
                  <div className="w-8 h-8 border border-white/[0.08] flex items-center justify-center shrink-0">
                    <Phone
                      size={14}
                      className="text-gray-600 group-hover:text-blue-400 transition-colors"
                    />
                  </div>

                  <div className="pt-0.5">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-gray-700 mb-1">
                      Phone
                    </p>

                    <p className="text-xs sm:text-sm text-gray-500 group-hover:text-white transition-colors">
                      {profile.mobile}
                    </p>
                  </div>
                </a>
              )}

            </div>

            {/* CONTACT CTA */}
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 mt-7 text-xs uppercase tracking-[0.15em] text-gray-500 hover:text-white transition-colors"
            >
              Start a conversation

              <ArrowUpRight
                size={13}
                className="text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>

          </div>

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="border-t border-white/[0.06] py-5">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-gray-700 text-center sm:text-left">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-700">
              <span className="w-1 h-1 rounded-full bg-blue-500" />
              <span>Built with purpose</span>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}
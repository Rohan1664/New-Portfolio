import { useContext, useEffect, useState } from "react";
import { ProfileContext } from "../context/ProfileContext";
import { getSkills } from "../services/skillService";
import AnimatedBackground from "../components/AnimatedBackground";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Mail,
  Phone,
  User,
  Target,
  Code2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function About() {
  const { profile } = useContext(ProfileContext);

  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills()
      .then((res) => {
        setSkills(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        setSkills([]);
      });
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#070809] flex items-center justify-center">
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    );
  }

  /* ============================================================
     SAFE PROFILE VALUES
  ============================================================ */

  const name =
    typeof profile.name === "string" && profile.name.trim()
      ? profile.name.trim()
      : "Developer";

  const about =
    typeof profile.about === "string" && profile.about.trim()
      ? profile.about.trim()
      : typeof profile.bio === "string" && profile.bio.trim()
        ? profile.bio.trim()
        : "";

  const goal =
    typeof profile.goal === "string" && profile.goal.trim()
      ? profile.goal.trim()
      : "";

  const email =
    typeof profile.email === "string" && profile.email.trim()
      ? profile.email.trim()
      : "";

  const mobile =
    typeof profile.mobile === "string" && profile.mobile.trim()
      ? profile.mobile.trim()
      : "";

  const github =
    typeof profile.github === "string" && profile.github.trim()
      ? profile.github.trim()
      : "";

  const linkedin =
    typeof profile.linkedin === "string" && profile.linkedin.trim()
      ? profile.linkedin.trim()
      : "";

  /* ============================================================
     OCCUPATIONS
  ============================================================ */

  const occupations = Array.isArray(profile.occupation)
    ? profile.occupation
        .filter(Boolean)
        .map((item) => String(item).trim())
        .filter(Boolean)
    : typeof profile.occupation === "string"
      ? profile.occupation
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  /* ============================================================
     VALID SKILLS
  ============================================================ */

  const validSkills = Array.isArray(skills)
    ? skills.filter(
        (skill) =>
          skill &&
          typeof skill.name === "string" &&
          skill.name.trim()
      )
    : [];

  const hasContact =
    Boolean(email) ||
    Boolean(mobile) ||
    Boolean(github) ||
    Boolean(linkedin);

  return (
    <>
      <AnimatedBackground />

      <main className="relative min-h-screen bg-transparent text-white">

        {/* ======================================================
            HERO
        ======================================================= */}

        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-16">

          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-blue-500" />

            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-500">
              01 — About
            </span>
          </div>

          <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-20 items-center">

            {/* LEFT */}

            <div>

              <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.055em] leading-[0.95]">
                Hello,
                <br />
                <span className="text-gray-500">
                  I'm {name}.
                </span>
              </h1>

              {occupations.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-8">

                  {occupations.map((occupation, index) => (
                    <div
                      key={`${occupation}-${index}`}
                      className="flex items-center gap-3"
                    >
                      <span className="text-sm sm:text-base text-gray-300">
                        {occupation}
                      </span>

                      {index < occupations.length - 1 && (
                        <span className="text-gray-700">
                          ·
                        </span>
                      )}
                    </div>
                  ))}

                </div>
              )}

              <p className="max-w-2xl mt-7 text-sm sm:text-base text-gray-400 leading-7">
                {about
                  ? about.split("\n")[0]
                  : "I build digital experiences and continuously explore new technologies."}
              </p>

            </div>


            {/* RIGHT — PROFILE IMAGE */}

            <div className="flex justify-center lg:justify-end">

              <div className="relative">

                <div className="absolute -inset-5 border border-white/[0.035] rounded-[2rem]" />

                <div className="absolute -inset-2 border border-blue-500/10 rounded-[1.6rem]" />

                <div className="relative w-52 h-64 sm:w-56 sm:h-72 overflow-hidden rounded-[1.4rem] border border-white/[0.1] bg-[#0d0f12]">

                  <img
                    src="../Rohanfasate.jpeg"
                    alt={`${name} profile`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070809]/50 via-transparent to-transparent pointer-events-none" />

                </div>

                <div className="absolute -bottom-5 -left-4 sm:-left-8 px-4 py-3 bg-[#0c0e11]/90 backdrop-blur-md border border-white/[0.08]">

                  <div className="flex items-center gap-2">

                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
                    </span>

                    <span className="text-[10px] uppercase tracking-[0.15em] text-gray-400">
                      Building & learning
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ======================================================
            MAIN INFORMATION
        ======================================================= */}

        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">

          <div className="border-t border-white/[0.08]">


            {/* ==================================================
                PROFILE / STORY
            =================================================== */}

            <div className="grid lg:grid-cols-[190px_1fr] border-b border-white/[0.08]">

              <div className="py-8 flex items-start gap-3">

                <User
                  size={15}
                  className="text-blue-400 mt-0.5"
                />

                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                  Profile
                </span>

              </div>


              <div className="py-8 lg:border-l lg:border-white/[0.08] lg:pl-10">

                <div className="grid lg:grid-cols-[1fr_270px] gap-10">

                  {/* STORY */}

                  <div>

                    <h2 className="text-xl sm:text-2xl font-medium tracking-tight mb-5">
                      My story
                    </h2>

                    {about ? (
                      <p className="text-sm sm:text-[15px] text-gray-300 leading-8 whitespace-pre-line break-words">
                        {about}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-600 italic">
                        More about me will be added soon.
                      </p>
                    )}

                  </div>


                  {/* CONTACT */}

                  {hasContact && (
                    <div className="lg:border-l lg:border-white/[0.08] lg:pl-8">

                      <div className="text-[10px] uppercase tracking-[0.25em] text-gray-600 mb-6">
                        Contact
                      </div>

                      <div className="space-y-5">

                        {email && (
                          <div className="flex items-start gap-3">

                            <Mail
                              size={15}
                              className="text-gray-600 mt-0.5 shrink-0"
                            />

                            <span className="text-xs sm:text-sm text-gray-400 break-all">
                              {email}
                            </span>

                          </div>
                        )}

                        {mobile && (
                          <div className="flex items-center gap-3">

                            <Phone
                              size={15}
                              className="text-gray-600 shrink-0"
                            />

                            <span className="text-xs sm:text-sm text-gray-400">
                              {mobile}
                            </span>

                          </div>
                        )}

                        {(github || linkedin) && (
                          <div className="flex items-center gap-2 pt-2">

                            {github && (
                              <a
                                href={github}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="group relative w-10 h-10 border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 hover:bg-white/[0.025] transition-all duration-300"
                              >
                                <FaGithub size={16} />

                                <ArrowUpRight
                                  size={9}
                                  className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                />
                              </a>
                            )}

                            {linkedin && (
                              <a
                                href={linkedin}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="group relative w-10 h-10 border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all duration-300"
                              >
                                <FaLinkedin size={16} />

                                <ArrowUpRight
                                  size={9}
                                  className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                />
                              </a>
                            )}

                          </div>
                        )}

                      </div>

                    </div>
                  )}

                </div>

              </div>

            </div>


            {/* ==================================================
                GOAL
            =================================================== */}

            {goal && (
              <div className="grid lg:grid-cols-[190px_1fr] border-b border-white/[0.08]">

                <div className="py-8 flex items-start gap-3">

                  <Target
                    size={15}
                    className="text-blue-400 mt-0.5"
                  />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                    Direction
                  </span>

                </div>


                <div className="py-8 lg:border-l lg:border-white/[0.08] lg:pl-10">

                  <div className="max-w-3xl">

                    <div className="flex items-center gap-2 mb-5">

                      <Sparkles
                        size={15}
                        className="text-blue-400"
                      />

                      <h2 className="text-xl sm:text-2xl font-medium tracking-tight">
                        What I'm working toward
                      </h2>

                    </div>

                    <p className="text-sm sm:text-[15px] text-gray-300 leading-8 whitespace-pre-line break-words">
                      {goal}
                    </p>

                  </div>

                </div>

              </div>
            )}


            {/* ==================================================
                TECHNOLOGIES
            =================================================== */}

            <div className="grid lg:grid-cols-[190px_1fr] border-b border-white/[0.08]">

              <div className="py-8 flex items-start gap-3">

                <Code2
                  size={15}
                  className="text-blue-400 mt-0.5"
                />

                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                  Stack
                </span>

              </div>


              <div className="py-8 lg:border-l lg:border-white/[0.08] lg:pl-10">

                <div className="mb-7">

                  <h2 className="text-xl sm:text-2xl font-medium tracking-tight">
                    Technologies I work with
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    A collection of tools and technologies I use while
                    building projects.
                  </p>

                </div>


                {validSkills.length > 0 ? (

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-white/[0.08]">

                    {validSkills.map((skill, index) => (

                      <div
                        key={skill._id || index}
                        className="group relative min-h-[92px] p-5 border-r border-b border-white/[0.08] overflow-hidden hover:bg-white/[0.02] transition-all duration-300"
                      >

                        <span className="absolute top-4 right-4 text-[9px] tracking-wider text-gray-700 group-hover:text-gray-600 transition-colors">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="h-full flex items-center pr-5">

                          <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors break-words">
                            {skill.name.trim()}
                          </span>

                        </div>

                        <span className="absolute bottom-0 left-0 h-px w-0 bg-blue-500 group-hover:w-full transition-all duration-500" />

                      </div>

                    ))}

                  </div>

                ) : (

                  <div className="border border-white/[0.08] px-5 py-7">

                    <p className="text-sm text-gray-600 italic">
                      Skills will be added soon.
                    </p>

                  </div>

                )}

              </div>

            </div>


            {/* ==================================================
                FOOTER
            =================================================== */}

            <div className="py-14">

              <div className="flex items-center gap-4">

                <div className="h-px flex-1 bg-white/[0.06]" />

                <div className="flex items-center gap-2">

                  <span className="w-1 h-1 rounded-full bg-blue-500" />

                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-gray-600 text-center">
                    Always learning · Always building
                  </span>

                  <span className="w-1 h-1 rounded-full bg-blue-500" />

                </div>

                <div className="h-px flex-1 bg-white/[0.06]" />

              </div>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}
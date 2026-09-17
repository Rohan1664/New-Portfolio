import { useEffect, useState } from "react";
import { getSkills } from "../services/skillService";
import SkillCard from "../components/SkillCard";
import AnimatedBackground from "../components/AnimatedBackground";

import {
  Code2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkills()
      .then((res) => {
        setSkills(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        setSkills([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const validSkills = Array.isArray(skills)
    ? skills.filter(
        (skill) =>
          skill &&
          typeof skill.name === "string" &&
          skill.name.trim()
      )
    : [];

  return (
    <>
      {/* =====================================================
          SEO
      ====================================================== */}

      <Helmet>
        <title>Skills | Rohan Fasate</title>

        <meta
          name="description"
          content="Technical skills of Rohan Fasate including React.js, Node.js, Express.js, MongoDB and MERN stack development."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://rohan.nishantp.me/skills"
        />
      </Helmet>


      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <AnimatedBackground />


      {/* =====================================================
          PAGE
      ====================================================== */}

      <main className="relative min-h-screen bg-transparent text-white">

        {/* ===================================================
            HERO
        ==================================================== */}

        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-14 sm:pb-20">

          {/* LABEL */}

          <div className="flex items-center gap-3 mb-8">

            <span className="w-8 h-px bg-blue-500" />

            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-500">
              03 — Skills
            </span>

          </div>


          {/* HERO */}

          <div className="grid lg:grid-cols-[1fr_280px] gap-10 items-end">

            {/* TITLE */}

            <div>

              <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.055em] leading-[0.95]">

                Tools I use
                <br />

                <span className="text-gray-500">
                  to build.
                </span>

              </h1>

              <p className="max-w-2xl mt-7 text-sm sm:text-base text-gray-400 leading-7">
                Technologies, frameworks, and tools I use to
                turn ideas into reliable and thoughtful digital
                experiences.
              </p>

            </div>


            {/* SKILL COUNT */}

            <div className="lg:justify-self-end">

              <div className="border border-white/[0.08] bg-white/[0.015] px-6 py-5 min-w-[180px]">

                <div className="text-[10px] uppercase tracking-[0.25em] text-gray-600 mb-3">
                  Technologies
                </div>

                <div className="flex items-end gap-2">

                  <span className="text-4xl font-semibold tracking-tight">
                    {loading ? "—" : validSkills.length}
                  </span>

                  <span className="text-sm text-gray-600 mb-1">
                    {validSkills.length === 1
                      ? "skill"
                      : "skills"}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            SKILLS SECTION
        ====================================================== */}

        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">

          <div className="border-t border-white/[0.08]">

            {/* SECTION HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-6 border-b border-white/[0.08]">

              <div className="flex items-center gap-3">

                <Code2
                  size={16}
                  className="text-blue-400"
                />

                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                  Technical Stack
                </span>

              </div>


              {!loading && validSkills.length > 0 && (
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600">
                  {validSkills.length}{" "}
                  {validSkills.length === 1
                    ? "technology"
                    : "technologies"}
                </span>
              )}

            </div>


            {/* =================================================
                LOADING
            ================================================== */}

            {loading && (

              <div className="flex flex-col items-center justify-center py-28">

                <div className="w-12 h-12 border border-white/[0.08] flex items-center justify-center mb-5">

                  <Loader2
                    size={20}
                    className="text-blue-400 animate-spin"
                  />

                </div>

                <p className="text-sm text-gray-500">
                  Loading skills...
                </p>

              </div>

            )}


            {/* =================================================
                EMPTY STATE
            ================================================== */}

            {!loading && validSkills.length === 0 && (

              <div className="py-24 text-center">

                <div className="w-14 h-14 mx-auto border border-white/[0.08] flex items-center justify-center mb-6">

                  <Code2
                    size={22}
                    className="text-gray-600"
                  />

                </div>

                <h2 className="text-xl font-medium text-gray-300 mb-2">
                  No skills yet
                </h2>

                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Skills will appear here once they are added.
                </p>

              </div>

            )}


            {/* =================================================
                SKILLS
            ================================================== */}

            {!loading && validSkills.length > 0 && (

              <div className="pt-8">

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">

                  {validSkills.map((skill, index) => (

                    <div
                      key={skill._id || index}
                      className="group relative h-full"
                    >

                      {/* NUMBER */}

                      <div className="absolute -top-3 -left-2 z-10">

                        <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 bg-[#070809] border border-white/[0.08] text-[9px] tracking-wider text-gray-600 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all duration-300">

                          {String(index + 1).padStart(2, "0")}

                        </span>

                      </div>


                      {/* CARD */}

                      <div className="h-full transition-transform duration-300 group-hover:-translate-y-1">

                        <SkillCard skill={skill} />

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            )}

          </div>


          {/* =====================================================
              BOTTOM STATEMENT
          ====================================================== */}

          {!loading && validSkills.length > 0 && (

            <div className="pt-16">

              <div className="border-t border-white/[0.06] pt-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                  <div className="flex items-center gap-3">

                    <Sparkles
                      size={14}
                      className="text-blue-400"
                    />

                    <div>

                      <p className="text-sm text-gray-500">
                        Always learning new technologies.
                      </p>

                      <p className="text-xs text-gray-700 mt-1">
                        Learn · Build · Improve
                      </p>

                    </div>

                  </div>


                  <div className="text-[9px] uppercase tracking-[0.2em] text-gray-700">
                    My current toolkit
                  </div>

                </div>

              </div>

            </div>

          )}

        </section>

      </main>
    </>
  );
}
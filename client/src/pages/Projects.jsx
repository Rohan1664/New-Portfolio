import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { getProjects } from "../services/projectService";
import ProjectCard from "../components/ProjectCard";
import AnimatedBackground from "../components/AnimatedBackground";

import {
  FolderGit2,
  Loader2,
  ArrowDown,
} from "lucide-react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects()
      .then((res) => {
        setProjects(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        setProjects([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Helmet>
        <title>Projects | Rohan Fasate</title>

        <meta
          name="description"
          content="Explore full stack web development projects built using React, Node.js, Express and MongoDB."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://rohan.nishantp.me/projects"
        />
      </Helmet>

      <AnimatedBackground />

      <main className="relative min-h-screen bg-transparent text-white">

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-14 sm:pb-20">

          {/* LABEL */}

          <div className="flex items-center gap-3 mb-8">

            <span className="w-8 h-px bg-blue-500" />

            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-500">
              02 — Projects
            </span>

          </div>


          {/* HERO CONTENT */}

          <div className="grid lg:grid-cols-[1fr_280px] gap-10 items-end">

            {/* TITLE */}

            <div>

              <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.055em] leading-[0.95]">

                Things I've
                <br />

                <span className="text-gray-500">
                  built.
                </span>

              </h1>

              <p className="max-w-2xl mt-7 text-sm sm:text-base text-gray-400 leading-7">
                A selection of projects where I turn ideas into
                functional, scalable, and thoughtful digital
                experiences.
              </p>

            </div>


            {/* PROJECT COUNT */}

            <div className="lg:justify-self-end">

              <div className="border border-white/[0.08] bg-white/[0.015] px-6 py-5 min-w-[180px]">

                <div className="text-[10px] uppercase tracking-[0.25em] text-gray-600 mb-3">
                  Selected work
                </div>

                <div className="flex items-end gap-2">

                  <span className="text-4xl font-semibold tracking-tight">
                    {loading ? "—" : projects.length}
                  </span>

                  <span className="text-sm text-gray-600 mb-1">
                    {projects.length === 1
                      ? "project"
                      : "projects"}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            PROJECTS
        ====================================================== */}

        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">

          <div className="border-t border-white/[0.08]">

            {/* SECTION HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-6 border-b border-white/[0.08]">

              <div className="flex items-center gap-3">

                <FolderGit2
                  size={16}
                  className="text-blue-400"
                />

                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                  Projects
                </span>

              </div>

              {!loading && projects.length > 0 && (
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600">
                  {projects.length}{" "}
                  {projects.length === 1
                    ? "project"
                    : "projects"}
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
                  Loading projects...
                </p>

              </div>
            )}


            {/* =================================================
                EMPTY
            ================================================== */}

            {!loading && projects.length === 0 && (
              <div className="py-24 text-center">

                <div className="w-14 h-14 mx-auto border border-white/[0.08] flex items-center justify-center mb-6">

                  <FolderGit2
                    size={22}
                    className="text-gray-600"
                  />

                </div>

                <h2 className="text-xl font-medium text-gray-300 mb-2">
                  No projects yet
                </h2>

                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Projects will appear here once they are added.
                </p>

              </div>
            )}


            {/* =================================================
                PROJECT GRID
            ================================================== */}

            {!loading && projects.length > 0 && (

              <div className="pt-8">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">

                  {projects
                    .filter((project) => project)
                    .map((project, index) => (

                      <div
                        key={project._id || index}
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

                          <ProjectCard project={project} />

                        </div>

                      </div>

                    ))}

                </div>

              </div>

            )}

          </div>


          {/* =====================================================
              BOTTOM NAVIGATION / STATEMENT
          ====================================================== */}

          {!loading && projects.length > 0 && (
            <div className="pt-16">

              <div className="border-t border-white/[0.06] pt-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                  <div>

                    <p className="text-sm text-gray-500">
                      More projects are continuously being built.
                    </p>

                    <p className="text-xs text-gray-700 mt-1">
                      Exploring · Building · Improving
                    </p>

                  </div>


                  <div className="flex items-center gap-2 text-gray-600">

                    <span className="text-[9px] uppercase tracking-[0.2em]">
                      Scroll to explore
                    </span>

                    <ArrowDown
                      size={13}
                      className="animate-bounce"
                    />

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
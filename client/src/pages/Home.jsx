import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

import { Helmet } from "react-helmet-async";
import { ProfileContext } from "../context/ProfileContext";

import AnimatedBackground from "../components/AnimatedBackground";
import { ActivityCalendar } from "react-activity-calendar";

export default function Home() {
  const { profile } = useContext(ProfileContext);

  const username = "Rohan1664";

  const [repos, setRepos] = useState(0);
  const [thisYearContrib, setThisYearContrib] = useState(0);
  const [totalContrib, setTotalContrib] = useState(0);
  const [contribData, setContribData] = useState([]);
  const [allContributions, setAllContributions] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [yearOpen, setYearOpen] = useState(false);
  const [blockSize, setBlockSize] = useState(10);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // RESPONSIVE BLOCK SIZE
  // =========================================================
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;

      if (w < 480) {
        setBlockSize(5);
      } else if (w < 768) {
        setBlockSize(7);
      } else if (w < 1024) {
        setBlockSize(9);
      } else {
        setBlockSize(11);
      }
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  // =========================================================
  // FETCH GITHUB DATA
  // =========================================================
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://api.github.com/users/${username}`
        );

        const data = await res.json();

        setRepos(data?.public_repos ?? 0);

        const contribRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}`
        );

        const contribJson = await contribRes.json();

        const contributions = contribJson?.contributions ?? [];

        setAllContributions(contributions);

        const yearList = [
          ...new Set(
            contributions.map((item) =>
              new Date(item.date).getUTCFullYear()
            )
          ),
        ].sort((a, b) => b - a);

        setYears(yearList);

        const defaultYear =
          yearList[0] || new Date().getUTCFullYear();

        setSelectedYear(defaultYear);

        applyYearData(defaultYear, contributions);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  // =========================================================
  // APPLY YEAR FILTER
  // =========================================================
  const applyYearData = (year, data = allContributions) => {
    const filtered = data.filter(
      (item) =>
        new Date(item.date).getUTCFullYear() === year
    );

    setContribData(filtered);

    setThisYearContrib(
      filtered.reduce(
        (sum, item) => sum + (item.count || 0),
        0
      )
    );

    setTotalContrib(
      data.reduce(
        (sum, item) => sum + (item.count || 0),
        0
      )
    );
  };

  // =========================================================
  // YEAR CHANGE
  // =========================================================
  const handleYearChange = (year) => {
    setSelectedYear(year);

    applyYearData(year, allContributions);

    setYearOpen(false);
  };

  // =========================================================
  // SAFE PROFILE VALUES
  // =========================================================
  const profileName =
    profile?.name || "Rohan Fasate";

  const profileBio =
    profile?.bio ||
    "I build modern, scalable and high-performance web applications using React.js, Node.js, Express.js and MongoDB. Passionate about creating beautiful user experiences and solving real-world problems through code.";

  const profileTitle =
    profile?.title || "Full Stack Developer";

  return (
    <>
      {/* =====================================================
          SEO
      ===================================================== */}
      <Helmet>

        <title>
          {profile?.name
            ? `${profile.name} | Full Stack Developer Portfolio`
            : "Rohan Fasate | Full Stack Developer Portfolio"}
        </title>

        <meta
          name="description"
          content={
            profile?.bio ||
            "Rohan Fasate is a Full Stack Developer specializing in React.js, Node.js, Express.js, MongoDB, scalable web applications, REST APIs, and modern user experiences."
          }
        />

        <meta
          name="keywords"
          content="Rohan Fasate, Rohan, Fasate, Full Stack Developer, React Developer, Node.js Developer, MongoDB Developer, JavaScript Developer, Portfolio"
        />

        <meta
          name="author"
          content={profile?.name || "Rohan Fasate"}
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://rohan.nishantp.me/"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content={`${profile?.name || "Rohan Fasate"} | Full Stack Developer`}
        />

        <meta
          property="og:description"
          content={
            profile?.bio ||
            "Rohan Fasate - Full Stack Developer building scalable web applications using modern technologies."
          }
        />

        <meta
          property="og:image"
          content="https://rohan.nishantp.me/og-image.avif"
        />

        <meta
          property="og:url"
          content="https://rohan.nishantp.me/"
        />

        <meta
          property="og:type"
          content="website"
        />

        {/* Twitter */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={`${profile?.name || "Rohan Fasate"} | Full Stack Developer`}
        />

        <meta
          name="twitter:description"
          content={
            profile?.bio ||
            "Full Stack Developer specializing in React.js, Node.js, Express.js and MongoDB."
          }
        />

        <meta
          name="twitter:image"
          content="https://rohan.nishantp.me/og-image.avif"
        />

        {/* Person Schema */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Rohan Fasate",
            alternateName: ["Rohan", "Fasate"],
            jobTitle: "Full Stack Developer",
            description:
              "Full Stack Developer specializing in React.js, Node.js, Express.js and MongoDB.",
            url: "https://rohan.nishantp.me/",
            image:
              "https://rohan.nishantp.me/Rohanfasate.avif",
            sameAs: [
              profile?.github,
              profile?.linkedin,
            ].filter(Boolean),
          })}
        </script>

      </Helmet>


      {/* =====================================================
          BACKGROUND
      ===================================================== */}
      <AnimatedBackground />


      {/* =====================================================
          MAIN
      ===================================================== */}
      <main className="relative z-10 overflow-hidden bg-[#070809] text-[#F5F7FA]">


        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="relative min-h-[calc(100svh-80px)] lg:min-h-screen flex items-center pt-20 pb-24 lg:pt-24 lg:pb-16">

          {/* Subtle Grid */}

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />


          {/* Accent Glow */}

          <div className="pointer-events-none absolute left-1/2 top-1/4 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#5B7CFF]/[0.07] blur-[140px] sm:h-[500px] sm:w-[500px]" />


          {/* HERO CONTAINER */}

          <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">


            {/* =================================================
                HERO GRID
            ================================================= */}

            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">


              {/* =================================================
                  PROFILE IMAGE

                  MOBILE → FIRST
                  DESKTOP → RIGHT
              ================================================= */}

              <div className="relative flex justify-center lg:order-2 lg:justify-end">

                {/* Outer Glow */}

                <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#5B7CFF]/10 blur-[90px] sm:h-80 sm:w-80 lg:h-96 lg:w-96" />


                <div className="relative">


                  {/* Image Frame */}

                  <div className="relative overflow-hidden rounded-[1.5rem] border border-[#292E35] bg-[#0C0E11] p-1.5 shadow-[0_30px_100px_rgba(0,0,0,0.45)]">

                    <img
                      src="../Rohanfasate.jpeg"
                      alt={`${profileName} - ${profileTitle}`}
                      className="relative h-64 w-64 rounded-[1.15rem] object-cover grayscale-[12%] transition-all duration-700 hover:scale-[1.02] hover:grayscale-0 sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                    />

                    {/* Image Overlay */}

                    <div className="pointer-events-none absolute inset-1.5 rounded-[1.15rem] bg-gradient-to-t from-black/30 via-transparent to-white/[0.03]" />

                  </div>


                  {/* =================================================
                      FLOATING LABEL
                  ================================================= */}

                  <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#292E35] bg-[#0C0E11]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-left-8 sm:translate-x-0">

                    <p className="text-[8px] uppercase tracking-[0.25em] text-[#6F7782]">
                      Currently building
                    </p>

                    <p className="mt-1 text-xs font-medium text-white">
                      Digital experiences
                    </p>

                  </div>


                  {/* Index */}

                  <div className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#292E35] bg-[#0C0E11] text-[10px] font-medium text-[#6C8CFF] shadow-xl sm:-right-4 sm:-top-4">

                    01

                  </div>

                </div>

              </div>


              {/* =================================================
                  CONTENT

                  MOBILE → SECOND
                  DESKTOP → LEFT
              ================================================= */}

              <div className="lg:order-1">


                {/* Availability */}

                <div className="mb-7 flex items-center gap-3">

                  <span className="relative flex h-2 w-2">

                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6C8CFF] opacity-50" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6C8CFF]" />

                  </span>

                  <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#8B929D] sm:text-[10px] sm:tracking-[0.28em]">
                    Available for opportunities
                  </span>

                </div>


                {/* Developer Label */}

                <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#6C8CFF] sm:text-xs sm:tracking-[0.3em]">
                  Full-Stack Developer
                </p>


                {/* Name */}

                <h1 className="max-w-4xl text-[clamp(3.1rem,11vw,8rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-white sm:text-[clamp(3.5rem,9vw,8rem)]">

                  {profileName}

                </h1>


                {/* Divider */}

                <div className="mt-7 h-px w-full max-w-xl bg-gradient-to-r from-[#30343A] to-transparent" />


                {/* Bio */}

                <p className="mt-6 max-w-2xl text-[14px] leading-7 text-[#8B929D] sm:mt-8 sm:text-base sm:leading-8 lg:text-lg">

                  {profileBio}

                </p>


                {/* =================================================
                    TECH STACK
                ================================================= */}

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[10px] uppercase tracking-[0.15em] text-[#AEB4BE] sm:mt-8 sm:gap-x-5 sm:text-xs sm:tracking-[0.16em]">

                  <span>React.js</span>

                  <span className="text-[#3A3F46]">
                    /
                  </span>

                  <span>Node.js</span>

                  <span className="text-[#3A3F46]">
                    /
                  </span>

                  <span>JavaScript</span>

                  <span className="text-[#3A3F46]">
                    /
                  </span>

                  <span>MongoDB</span>

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="mt-7 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">

                  {/* View Projects */}

                  <Link
                    to="/projects"
                    className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-medium text-[#070809] transition-all duration-300 hover:bg-[#DDE4FF] hover:shadow-[0_0_35px_rgba(108,140,255,0.15)]"
                  >

                    View Projects

                    <FaArrowUpRightFromSquare
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />

                  </Link>


                  {/* Resume */}

                  <a
                    href="/Rohan_Fsate_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-[#282C32] bg-[#0C0E11]/70 px-7 text-sm font-medium text-[#DDE1E7] transition-all duration-300 hover:border-[#4B515B] hover:bg-[#12151A]"
                  >

                    Download Resume

                  </a>

                </div>


                {/* =================================================
                    SOCIAL
                ================================================= */}

                <div className="mt-7 flex items-center gap-2 sm:mt-9">

                  {/* GitHub */}

                  {profile?.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="group rounded-full border border-[#20242A] p-3 text-[#7E8691] transition-all duration-300 hover:border-[#4B515B] hover:bg-[#111419] hover:text-white"
                    >

                      <FaGithub
                        size={16}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />

                    </a>
                  )}


                  {/* LinkedIn */}

                  {profile?.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="group rounded-full border border-[#20242A] p-3 text-[#7E8691] transition-all duration-300 hover:border-[#4B515B] hover:bg-[#111419] hover:text-white"
                    >

                      <FaLinkedin
                        size={16}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />

                    </a>
                  )}


                  {/* Email */}

                  {profile?.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Email"
                      className="group rounded-full border border-[#20242A] p-3 text-[#7E8691] transition-all duration-300 hover:border-[#4B515B] hover:bg-[#111419] hover:text-white"
                    >

                      <FaEnvelope
                        size={16}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />

                    </a>
                  )}

                </div>

              </div>

            </div>


            {/* =================================================
                SCROLL INDICATOR
            ================================================= */}

            <div className="mt-16 hidden items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-[#555C66] sm:flex">

              <span className="h-px w-10 bg-[#30343A]" />

              Scroll to explore

            </div>

          </div>

        </section>


        {/* =====================================================
            GITHUB ACTIVITY
        ===================================================== */}

        <section className="relative border-t border-[#171A1F] py-20 sm:py-28">

          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">


            {/* Section Heading */}

            <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#6C8CFF]">
                  02 / Activity
                </p>

                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                  GitHub Activity
                </h2>

                <p className="mt-3 text-sm text-[#6F7782] sm:text-base">
                  A look at my open-source activity and consistency.
                </p>

              </div>


              {/* GitHub Profile */}

              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#AEB4BE] transition-colors hover:text-white"
              >

                View profile

                <FaArrowUpRightFromSquare
                  size={10}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />

              </a>

            </div>


            {/* =================================================
                STATS
            ================================================= */}

            <div className="grid border-y border-[#20242A] sm:grid-cols-3">


              {/* Repositories */}

              <div className="border-b border-[#20242A] px-5 py-6 sm:border-b-0 sm:border-r sm:px-7 sm:py-7">

                <p className="text-[10px] uppercase tracking-[0.2em] text-[#626A75]">
                  Repositories
                </p>

                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {repos}
                </p>

              </div>


              {/* Selected Year */}

              <div className="border-b border-[#20242A] px-5 py-6 sm:border-b-0 sm:border-r sm:px-7 sm:py-7">

                <p className="text-[10px] uppercase tracking-[0.2em] text-[#626A75]">
                  {selectedYear || "Selected Year"}
                </p>

                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {thisYearContrib}
                </p>

                <p className="mt-1 text-xs text-[#555C66]">
                  contributions
                </p>

              </div>


              {/* Total */}

              <div className="px-5 py-6 sm:px-7 sm:py-7">

                <p className="text-[10px] uppercase tracking-[0.2em] text-[#626A75]">
                  Total Activity
                </p>

                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {totalContrib}
                </p>

                <p className="mt-1 text-xs text-[#555C66]">
                  contributions
                </p>

              </div>

            </div>


            {/* =================================================
                CONTRIBUTION GRAPH
            ================================================= */}

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#20242A] bg-[#0B0D10] sm:mt-10">


              {/* Calendar Header */}

              <div className="flex flex-col gap-5 border-b border-[#20242A] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                <div>

                  <p className="text-sm font-medium text-white">
                    Contribution activity
                  </p>

                  <p className="mt-1 text-xs text-[#626A75]">
                    Daily GitHub contributions
                  </p>

                </div>


                {/* Year Selector */}

                <div className="relative">

                  <button
                    onClick={() =>
                      setYearOpen(!yearOpen)
                    }
                    className="flex min-w-[105px] items-center justify-between gap-4 rounded-lg border border-[#292E35] bg-[#111419] px-3.5 py-2 text-xs font-medium text-[#D7DBE1] transition-colors hover:border-[#444A53]"
                  >

                    {selectedYear}

                    <span
                      className={`text-[#6C8CFF] transition-transform duration-200 ${
                        yearOpen
                          ? "rotate-180"
                          : ""
                      }`}
                    >
                      ▼
                    </span>

                  </button>


                  {yearOpen && (
                    <>

                      {/* Outside Click */}

                      <div
                        className="fixed inset-0 z-40"
                        onClick={() =>
                          setYearOpen(false)
                        }
                      />


                      {/* Dropdown */}

                      <div className="absolute right-0 z-50 mt-2 max-h-56 w-32 overflow-y-auto rounded-xl border border-[#292E35] bg-[#101318] p-1 shadow-2xl">

                        {years.map((year) => (

                          <button
                            key={year}
                            onClick={() =>
                              handleYearChange(year)
                            }
                            className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                              selectedYear === year
                                ? "bg-[#1A2030] text-[#8CA6FF]"
                                : "text-[#9AA1AC] hover:bg-[#171A1F] hover:text-white"
                            }`}
                          >

                            {year}

                          </button>

                        ))}

                      </div>

                    </>
                  )}

                </div>

              </div>


              {/* Calendar */}

              <div className="px-2 py-7 sm:px-6 sm:py-8 lg:px-8">

                {loading ? (

                  <div className="flex h-28 items-center justify-center">

                    <div className="flex items-center gap-3 text-xs text-[#626A75]">

                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6C8CFF]" />

                      Loading activity...

                    </div>

                  </div>

                ) : (

                  <div className="flex w-full justify-center overflow-x-auto overflow-y-hidden pb-2">

                    <ActivityCalendar
                      data={contribData}
                      blockSize={blockSize}
                      blockMargin={2}
                      fontSize={11}
                      colorScheme="dark"
                      theme={{
                        dark: [
                          "#15181D",
                          "#17254A",
                          "#263E78",
                          "#3E61B5",
                          "#6C8CFF",
                        ],
                      }}
                    />

                  </div>

                )}

              </div>

            </div>


            {/* =================================================
                BOTTOM CTA
            ================================================= */}

            <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-[#20242A] pt-7 sm:mt-10 sm:flex-row sm:items-center">

              <p className="text-xs text-[#626A75]">
                More projects and experiments available on GitHub.
              </p>

              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#292E35] px-5 py-2.5 text-xs font-medium text-[#D5D9DF] transition-all duration-300 hover:border-[#505762] hover:bg-[#12151A] hover:text-white"
              >

                GitHub Profile

                <FaArrowUpRightFromSquare
                  size={10}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />

              </a>

            </div>

          </div>

        </section>


        {/* =====================================================
            CLOSING STRIP
        ===================================================== */}

        <section className="border-t border-[#171A1F]">

          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-10">

            <div>

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#626A75]">
                {profileName}
              </p>

              <p className="mt-2 text-sm text-[#858C97]">
                Full-Stack Developer · Builder · Problem Solver
              </p>

            </div>


            {/* Footer Navigation */}

            <div className="flex items-center gap-5 text-xs text-[#626A75] sm:gap-6">

              <Link
                to="/projects"
                className="transition-colors hover:text-white"
              >
                Projects
              </Link>

              <Link
                to="/about"
                className="transition-colors hover:text-white"
              >
                About
              </Link>

              <Link
                to="/contact"
                className="transition-colors hover:text-white"
              >
                Contact
              </Link>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}
import { useState, useContext } from "react";
import { sendMessage } from "../services/contactService";
import { Helmet } from "react-helmet-async";
import { ProfileContext } from "../context/ProfileContext";
import AnimatedBackground from "../components/AnimatedBackground";

import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  ArrowUpRight,
  Send,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const { profile } = useContext(ProfileContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      await sendMessage(form);

      alert("Message sent successfully 🚀");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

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

  const bio =
    typeof profile.bio === "string" && profile.bio.trim()
      ? profile.bio.trim()
      : typeof profile.about === "string" && profile.about.trim()
        ? profile.about.trim()
        : "";

  const email =
    typeof profile.email === "string" && profile.email.trim()
      ? profile.email.trim()
      : "";

  const mobile =
    typeof profile.mobile === "string" && profile.mobile.trim()
      ? profile.mobile.trim()
      : "";

  const location =
    typeof profile.location === "string" && profile.location.trim()
      ? profile.location.trim()
      : "";

  const github =
    typeof profile.github === "string" && profile.github.trim()
      ? profile.github.trim()
      : "";

  const linkedin =
    typeof profile.linkedin === "string" && profile.linkedin.trim()
      ? profile.linkedin.trim()
      : "";

  return (
    <>
      <Helmet>
        <title>Contact Rohan Fasate</title>

        <meta
          name="description"
          content="Contact Rohan Fasate for freelance projects, web development opportunities and collaborations."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://rohan.nishantp.me/contact"
        />
      </Helmet>

      <AnimatedBackground />

      <main className="relative min-h-screen bg-transparent text-white">

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-14 sm:pb-20">

          {/* LABEL */}

          <div className="flex items-center gap-3 mb-8">

            <span className="w-8 h-px bg-blue-500" />

            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-500">
              04 — Contact
            </span>

          </div>


          {/* TITLE */}

          <div className="max-w-4xl">

            <h1 className="text-[42px] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.055em] leading-[0.95]">

              Let's build
              <br />

              <span className="text-gray-500">
                something together.
              </span>

            </h1>

            {bio && (
              <p className="max-w-2xl mt-7 text-sm sm:text-base text-gray-400 leading-7">
                {bio}
              </p>
            )}

          </div>

        </section>


        {/* =====================================================
            CONTACT CONTENT
        ====================================================== */}

        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">

          <div className="border-t border-white/[0.08]">

            <div className="grid lg:grid-cols-[1fr_1.15fr]">


              {/* =================================================
                  LEFT — CONTACT INFORMATION
              ================================================== */}

              <div className="py-8 lg:py-10 lg:pr-12">

                {/* SECTION LABEL */}

                <div className="flex items-center gap-3 mb-8">

                  <MessageSquare
                    size={15}
                    className="text-blue-400"
                  />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                    Get in touch
                  </span>

                </div>


                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                  Have a project in mind?
                </h2>

                <p className="text-sm text-gray-500 leading-7 mt-4 max-w-md">
                  Whether you want to discuss a project, collaboration,
                  internship opportunity, or simply say hello, feel free
                  to reach out.
                </p>


                {/* CONTACT DETAILS */}

                <div className="mt-10 space-y-1">

                  {/* EMAIL */}

                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center gap-4 py-4 border-b border-white/[0.07] hover:bg-white/[0.015] transition-all duration-300"
                    >

                      <div className="w-9 h-9 border border-white/[0.08] flex items-center justify-center shrink-0">

                        <Mail
                          size={15}
                          className="text-gray-500 group-hover:text-blue-400 transition-colors"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-1">
                          Email
                        </p>

                        <p className="text-sm text-gray-400 group-hover:text-white transition-colors break-all">
                          {email}
                        </p>

                      </div>

                      <ArrowUpRight
                        size={14}
                        className="text-gray-700 group-hover:text-blue-400 transition-colors shrink-0"
                      />

                    </a>
                  )}


                  {/* PHONE */}

                  {mobile && (
                    <a
                      href={`tel:${mobile}`}
                      className="group flex items-center gap-4 py-4 border-b border-white/[0.07] hover:bg-white/[0.015] transition-all duration-300"
                    >

                      <div className="w-9 h-9 border border-white/[0.08] flex items-center justify-center shrink-0">

                        <Phone
                          size={15}
                          className="text-gray-500 group-hover:text-blue-400 transition-colors"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-1">
                          Phone
                        </p>

                        <p className="text-sm text-gray-400 group-hover:text-white transition-colors">
                          {mobile}
                        </p>

                      </div>

                      <ArrowUpRight
                        size={14}
                        className="text-gray-700 group-hover:text-blue-400 transition-colors shrink-0"
                      />

                    </a>
                  )}


                  {/* LOCATION */}

                  {location && (
                    <div className="group flex items-center gap-4 py-4 border-b border-white/[0.07]">

                      <div className="w-9 h-9 border border-white/[0.08] flex items-center justify-center shrink-0">

                        <MapPin
                          size={15}
                          className="text-gray-500"
                        />

                      </div>

                      <div className="min-w-0">

                        <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-1">
                          Location
                        </p>

                        <p className="text-sm text-gray-400 break-words">
                          {location}
                        </p>

                      </div>

                    </div>
                  )}

                </div>


                {/* SOCIALS */}

                {(github || linkedin) && (
                  <div className="mt-8">

                    <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-4">
                      Find me online
                    </p>

                    <div className="flex gap-2">

                      {github && (
                        <a
                          href={github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub"
                          className="group relative w-11 h-11 border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 hover:bg-white/[0.025] transition-all duration-300"
                        >

                          <FaGithub size={17} />

                          <ArrowUpRight
                            size={8}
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
                          className="group relative w-11 h-11 border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all duration-300"
                        >

                          <FaLinkedin size={17} />

                          <ArrowUpRight
                            size={8}
                            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          />

                        </a>
                      )}

                    </div>

                  </div>
                )}

              </div>


              {/* =================================================
                  RIGHT — FORM
              ================================================== */}

              <div className="border-t lg:border-t-0 lg:border-l border-white/[0.08] py-8 lg:py-10 lg:pl-12">

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <p className="text-[10px] uppercase tracking-[0.25em] text-gray-600 mb-2">
                      Start a conversation
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      Send a message
                    </h2>

                  </div>

                  <Send
                    size={18}
                    className="text-blue-400"
                  />

                </div>


                {/* NAME */}

                <div className="mb-5">

                  <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-2">
                    Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="w-full h-12 px-4 bg-white/[0.02] border border-white/[0.08] text-sm text-white placeholder:text-gray-700 outline-none focus:border-blue-500/50 focus:bg-white/[0.025] transition-all duration-300"
                  />

                </div>


                {/* EMAIL */}

                <div className="mb-5">

                  <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    className="w-full h-12 px-4 bg-white/[0.02] border border-white/[0.08] text-sm text-white placeholder:text-gray-700 outline-none focus:border-blue-500/50 focus:bg-white/[0.025] transition-all duration-300"
                  />

                </div>


                {/* MESSAGE */}

                <div className="mb-6">

                  <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-2">
                    Message
                  </label>

                  <textarea
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                    className="w-full min-h-[170px] px-4 py-4 bg-white/[0.02] border border-white/[0.08] text-sm text-white placeholder:text-gray-700 outline-none resize-none focus:border-blue-500/50 focus:bg-white/[0.025] transition-all duration-300"
                  />

                </div>


                {/* BUTTON */}

                <button
                  onClick={submit}
                  disabled={loading}
                  className="group w-full h-12 px-5 flex items-center justify-between bg-blue-500 hover:bg-blue-400 disabled:opacity-60 disabled:cursor-not-allowed text-white transition-all duration-300"
                >

                  <span className="text-sm font-medium">
                    {loading ? "Sending..." : "Send message"}
                  </span>

                  {!loading && (
                    <ArrowUpRight
                      size={17}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  )}

                </button>

              </div>

            </div>

          </div>


          {/* =====================================================
              BOTTOM
          ====================================================== */}

          <div className="pt-14">

            <div className="flex items-center gap-4">

              <div className="h-px flex-1 bg-white/[0.06]" />

              <div className="flex items-center gap-2">

                <span className="w-1 h-1 rounded-full bg-blue-500" />

                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-gray-600 text-center">
                  Open to opportunities & collaborations
                </span>

                <span className="w-1 h-1 rounded-full bg-blue-500" />

              </div>

              <div className="h-px flex-1 bg-white/[0.06]" />

            </div>

          </div>

        </section>

      </main>
    </>
  );
}
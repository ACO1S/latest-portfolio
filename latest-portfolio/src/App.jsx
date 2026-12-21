
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   ASSET PATH
========================================= */

const BASE_URL = import.meta.env.BASE_URL;

const asset = (path) =>
  `${BASE_URL}${path.replace(/^\/+/, "")}`;

/* =========================================
   PORTFOLIO CONTENT
========================================= */

const portfolio = {
  name: "FRANCOIS DUNGCA",
  role: "MULTIDISCIPLINARY CREATIVE",

  introduction:
    "An Information Systems student working across technology, design, multimedia, and project management. I enjoy developing ideas, leading tasks, collaborating with people, and turning concepts into meaningful digital experiences.",

  education: [
    {
      year: "2023 — PRESENT",
      title: "Bachelor of Science in Information Systems",
      school: "La Verdad Christian College, Inc.",
    },
    {
      year: "2021 — 2023",
      title: "Senior High School",
      school: "La Verdad Christian School, Inc.",
    },
  ],

  competitions: [
    {
      number: "01",
      title: "SEMICOLON",
      image: "/competition-01.jpg",
    },
    {
      number: "02",
      title: "IRCITE 2024",
      image: "/competition-02.jpg",
    },
    {
      number: "03",
      title: "IRCITE 2024",
      image: "/competition-03.jpg",
    },
    {
      number: "04",
      title: "GDGoC-HAU",
      image: "/competition-04.jpg",
    },
  ],

  certifications: [
    {
      number: "01",
      title: "CYBERSEC",
      image: "/c1.webp",
    },
    {
      number: "02",
      title: "PICCoN",
      image: "/c2.webp",
    },
    {
      number: "03",
      title: "CYBERSEC",
      image: "/c3.webp",
    },
    {
      number: "04",
      title: "DICT",
      image: "/c4.webp",
    },
    {
      number: "05",
      title: "COURSERA",
      image: "/c5.webp",
    },
  ],

  skills: [
    "React",
    "JavaScript",
    "HTML / CSS",
    "Python",
    "C#",
    "Laravel",
    "Figma",
    "Photoshop",
    "Illustrator",
    "Canva",
    "CapCut",
    "UI / UX Design",
    "Project Management",
    "Business Analysis",
    "Multimedia Editing",
  ],

  experience: [
    {
      number: "01",
      company: "OUR LADY OF FATIMA",
      image: "/e1.webp",
    },
    {
      number: "02",
      company: "Loelskie Photography",
      image: "/e2.webp",
    },
    {
      number: "03",
      company: "Presas Production",
      image: "/e3.webp",
    },
    {
      number: "04",
      company: "PSAS / Student Affairs",
      image: "/e4.webp",
    },
    {
      number: "05",
      company: "Vector Tech Capital LLC",
      image: "/e5.webp",
    },
  ],

  projects: [
    {
      number: "01",
      title: "LOELSKIE PORTFOLIO",
      category: "WEB DESIGN · BUSINESS ANALYSIS",
      image: "/p1.webp",
      description:
        "A photography portfolio website developed with attention to business requirements, user experience, and visual presentation.",
      link: "https://loelskiee-photography.onrender.com/",
    },
    {
      number: "02",
      title: "HOUSE OF CHICKEN",
      category: "UI / UX · DIGITAL ORDERING",
      image: "/p2.webp",
      description:
        "A digital ordering experience designed for a local food business, focusing on menu browsing and order placement.",
      link: "https://www.figma.com/design/23yfZFcz3C805MNCSojChJ/HOUSE-OF-CHICKEN?node-id=1-3&t=DfG3ht41nR7JhsH0-1",
    },
    {
      number: "03",
      title: "PROJECT AERIS",
      category: "SYSTEM DEVELOPMENT · PROJECT MANAGEMENT",
      image: "/p3.webp",
      description:
        "An AI-assisted emergency response and incident surveillance system for Barangay Sampaloc, Apalit, Pampanga.",
      link: "https://www.figma.com/design/6okUsrZpA0sMM83VtsW033/PROJECT--AERIES?node-id=0-1&t=jlOdgkf3McSLm0QJ-1",
    },
    {
      number: "04",
      title: "GMSAMS",
      category: "SYSTEM PROJECT",
      image: "/p4.webp",
      description:
        "A featured system project. Replace this description with the actual project overview.",
      link: "https://www.figma.com/design/MMyGupAI0PUHoqIumpzxQ8/GMSAMS?node-id=0-1&t=sf04eUQGMp5LH4xh-1",
    },
  ],

  designCategories: [
    {
      number: "01",
      title: "PROJECTS",
      description:
        "Client work, freelance projects, and professional creative outputs.",
      count: "01",
      image: "/pubmats.webp",
      link: "https://drive.google.com/drive/folders/1WnT51ox8wb_aOOfQbosT9uxGUfmDpvZC?usp=sharing",
    },
    {
      number: "02",
      title: "ACADEME",
      description:
        "School projects, publications, and academic designs.",
      count: "02",
      image: "/graphics.webp",
      link: "https://drive.google.com/drive/folders/1mM7MoXkAV_KugD2T8I86gIksGKe5mwk2?usp=sharing",
    },
  ],

  motionCategories: [
    {
      number: "01",
      title: "ANIMATION",
      description:
        "2D animation, animated visuals, and motion-based storytelling.",
      video: "/2D.webm",
      poster: "/2D.webm",
      link: "https://drive.google.com/drive/folders/1rfPCv1qm2rbGeU9F3nErroGfOpyVY5eV?usp=sharing",
    },
    {
      number: "02",
      title: "VIDEO EDITING",
      description:
        "Documentary editing, post-production, and multimedia storytelling.",
      video: "/VE.webm",
      poster: "/VE.webm",
      link: "https://drive.google.com/drive/folders/1yU3qJPrSFk8iqIrDrPqVh_62hNPeaPxf?usp=sharing",
    },
  ],
};

/* =========================================
   MAIN APP
========================================= */

function App() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia(
        "(max-width: 700px)"
      ).matches;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const scenes = gsap.utils.toArray(".scene");

      if (isMobile || reduceMotion) {
        gsap.set(scenes, {
          clearProps: "all",
          position: "relative",
          opacity: 1,
          visibility: "visible",
          transform: "none",
        });

        gsap.set(".cinema-stage", {
          height: "auto",
          overflow: "visible",
        });

        return;
      }

      gsap.set(scenes, {
        autoAlpha: 0,
        scale: 0.96,
        x: 0,
        y: 0,
        rotation: 0,
        transformOrigin: "center center",
      });

      gsap.set(".scene-intro", {
        autoAlpha: 1,
        scale: 1,
      });

      /* =========================================
         DECORATIVE ANIMATIONS
      ========================================= */

      gsap.to(".floating-disc", {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".intro-orbit", {
        y: -25,
        x: 15,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(".dvd-disc", {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });

      /* =========================================
         MAIN SCROLL TIMELINE
      ========================================= */

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },
        scrollTrigger: {
          trigger: ".cinema-stage",
          start: "top top",
          end: () => `+=${window.innerHeight * 38}`,
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* =========================================
         TRANSITION HELPER
      ========================================= */

      const transition = (
        current,
        next,
        direction = 1,
        duration = 1.5
      ) => {
        timeline
          .to(current, {
            autoAlpha: 0,
            scale: 0.94,
            x: direction * -45,
            filter: "blur(5px)",
            duration,
            ease: "power2.inOut",
          })
          .fromTo(
            next,
            {
              autoAlpha: 0,
              scale: 1.035,
              x: direction * 45,
              filter: "blur(5px)",
            },
            {
              autoAlpha: 1,
              scale: 1,
              x: 0,
              filter: "blur(0px)",
              duration,
              ease: "power2.out",
            },
            "<0.25"
          );
      };

      /* =========================================
         01 — INTRO
      ========================================= */

      timeline
        .to(".intro-title", {
          scale: 1.12,
          y: -30,
          letterSpacing: "-0.09em",
          duration: 1.5,
          ease: "power2.inOut",
        })
        .to(
          ".intro-disc",
          {
            scale: 1.8,
            rotation: 75,
            x: "12vw",
            duration: 1.8,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(
          ".intro-copy",
          {
            y: -25,
            autoAlpha: 0,
            duration: 0.9,
          },
          "<0.5"
        )
        .to({}, { duration: 0.4 });

      /* =========================================
         02 — INTRO TO ABOUT
      ========================================= */

      timeline
        .to(".scene-intro", {
          autoAlpha: 0,
          scale: 1.08,
          filter: "blur(8px)",
          duration: 1.5,
          ease: "power2.inOut",
        })
        .fromTo(
          ".scene-about",
          {
            autoAlpha: 0,
            scale: 1.04,
            filter: "blur(5px)",
          },
          {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.5,
            ease: "power2.out",
          },
          "<0.3"
        )
        .fromTo(
          ".about-photo",
          {
            scale: 1.18,
            x: 45,
            rotation: 4,
          },
          {
            scale: 1,
            x: 0,
            rotation: -3,
            duration: 1.5,
            ease: "power2.out",
          },
          "<0.2"
        )
        .fromTo(
          ".about-heading",
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
          },
          "<0.35"
        )
        .fromTo(
          ".about-introduction",
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
          },
          "<0.3"
        )
        .to({}, { duration: 0.8 });

      /* =========================================
         03 — ABOUT TO EDUCATION
      ========================================= */

      transition(
        ".scene-about",
        ".scene-education",
        1,
        1.4
      );

      timeline
        .fromTo(
          ".education-card",
          {
            y: 45,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.18,
            duration: 0.9,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 0.8 });

      /* =========================================
         04 — EDUCATION TO COMPETITIONS
      ========================================= */

      transition(
        ".scene-education",
        ".scene-competitions",
        1,
        1.4
      );

      timeline
        .fromTo(
          ".competition-card",
          {
            y: 35,
            scale: 0.97,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            stagger: 0.12,
            duration: 0.85,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 0.8 });

      /* =========================================
         05 — COMPETITIONS TO CERTIFICATIONS
      ========================================= */

      transition(
        ".scene-competitions",
        ".scene-certifications",
        1,
        1.4
      );

      timeline
        .fromTo(
          ".certification-card",
          {
            y: 30,
            scale: 0.97,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            stagger: 0.08,
            duration: 0.75,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 0.8 });

      /* =========================================
         06 — CERTIFICATIONS TO SKILLS
      ========================================= */

      transition(
        ".scene-certifications",
        ".scene-skills",
        -1,
        1.5
      );

      timeline
        .fromTo(
          ".skill-item",
          {
            y: 35,
            scale: 0.9,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            stagger: 0.07,
            duration: 0.65,
            ease: "back.out(1.3)",
          },
          "<0.4"
        )
        .to({}, { duration: 0.9 });

      /* =========================================
         07 — SKILLS TO EXPERIENCE
      ========================================= */

      transition(
        ".scene-skills",
        ".scene-experience",
        1,
        1.4
      );

      timeline
        .fromTo(
          ".experience-card",
          {
            y: 35,
            scale: 0.97,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 0.9 });

      /* =========================================
         08 — EXPERIENCE TO PROJECTS
      ========================================= */

      transition(
        ".scene-experience",
        ".scene-projects",
        -1,
        1.5
      );

      /* HORIZONTAL PROJECT SCROLL */

      timeline.to(
        ".project-track",
        {
          x: () => {
            const track = document.querySelector(
              ".project-track"
            );

            const scene = document.querySelector(
              ".scene-projects"
            );

            if (!track || !scene) return 0;

            const leftOffset = track.offsetLeft;
            const rightPadding = scene.clientWidth * 0.06;

            const availableWidth =
              scene.clientWidth -
              leftOffset -
              rightPadding;

            const distance =
              track.scrollWidth - availableWidth;

            return -Math.max(0, distance);
          },
          duration: 9,
          ease: "none",
        },
        "<0.5"
      );

      timeline.to({}, { duration: 1.5 });

      /* =========================================
         09 — PROJECTS TO GRAPHIC DESIGN
      ========================================= */

      transition(
        ".scene-projects",
        ".scene-design",
        1,
        1.5
      );

      timeline
        .fromTo(
          ".design-category",
          {
            y: 45,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 0.9 });

      /* =========================================
         10 — GRAPHIC DESIGN TO MOTION
      ========================================= */

      transition(
        ".scene-design",
        ".scene-video",
        -1,
        1.5
      );

      timeline
        .fromTo(
          ".motion-card",
          {
            y: 45,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 1 });

      /* =========================================
         11 — MOTION TO END CREDITS
      ========================================= */

      transition(
        ".scene-video",
        ".scene-contact",
        1,
        1.7
      );

      timeline
        .fromTo(
          ".credits-content",
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.3,
            ease: "power2.out",
          },
          "<0.35"
        )
        .to({}, { duration: 1.2 });

      /* =========================================
         BACKGROUND PARALLAX
      ========================================= */

      gsap.to(".parallax-back", {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: ".cinema-stage",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      /* =========================================
         REFRESH
      ========================================= */

      const refresh = () => ScrollTrigger.refresh();

      window.addEventListener("load", refresh);
      window.addEventListener("resize", refresh);

      return () => {
        window.removeEventListener("load", refresh);
        window.removeEventListener("resize", refresh);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  /* =========================================
     JSX — PORTFOLIO
  ========================================= */

  return (
    <main ref={root} className="portfolio">
      <div className="scroll-hint">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </div>

      <div className="cinema-stage">
        <div className="grain" />
        <div className="parallax-back" />

        {/* OPENING */}

        <section className="scene scene-intro">
          <div className="intro-orbit">
            <div className="floating-disc intro-disc">
              <span>FD</span>
              <small>PERSONAL EDITION · 2026</small>
            </div>
          </div>

          <div className="intro-copy">
            <p className="eyebrow">
              A DIGITAL PORTFOLIO PRESENTATION
            </p>

            <h1 className="intro-title">
              {portfolio.name}
            </h1>

            <p className="intro-role">
              {portfolio.role}
            </p>

            <span className="intro-index">
              VOL. 01 — 2026
            </span>
          </div>

          <div className="intro-bottom">
            <span>DESIGN · TECHNOLOGY · STORYTELLING</span>
            <span>PRESS SCROLL TO BEGIN ↓</span>
          </div>
        </section>

        {/* ABOUT */}

        <section className="scene scene-about">
          <div className="about-layout">
            <div className="about-photo-wrap">
              <img
                className="about-photo"
                src={asset("/portrait.jpg")}
                alt="Portrait of Francois Dungca"
              />

              <span className="photo-sticker">
                THAT'S ME!
              </span>
            </div>

            <div className="about-text">
              <p className="eyebrow">
                CHAPTER 01 / THE PERSON
              </p>

              <h2 className="about-heading">
                HELLO,
                <br />
                I'M FRANCOIS<span>.</span>
              </h2>

              <p className="about-introduction">
                {portfolio.introduction}
              </p>

              <div className="about-note">
                CURRENTLY EXPLORING THE CREATIVE SIDE OF TECH.
              </div>
            </div>
          </div>

          <span className="scene-number">01 — 10</span>
        </section>

        {/* EDUCATION */}

        <section className="scene scene-education">
          <div className="scene-heading">
            <p className="eyebrow">
              CHAPTER 02 / THE BACKGROUND
            </p>

            <h2>
              MY ACADEMIC
              <br />
              PLAYLIST.
            </h2>
          </div>

          <div className="education-list">
            {portfolio.education.map((item, index) => (
              <article
                className="education-card"
                key={item.title}
              >
                <span className="card-number">
                  0{index + 1}
                </span>

                <div>
                  <p className="eyebrow">
                    {item.year}
                  </p>

                  <h3>{item.title}</h3>

                  <p>{item.school}</p>
                </div>

                <span className="card-star">✳</span>
              </article>
            ))}
          </div>

          <span className="scene-number">02 — 10</span>
        </section>

        {/* COMPETITIONS */}

        <section className="scene scene-competitions">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">
                CHAPTER 03 / THE EXPERIENCE
              </p>

              <h2>
                COMPETITIONS<span>.</span>
              </h2>
            </div>

            <p className="gallery-description">
              MOMENTS OF PARTICIPATION, COLLABORATION,
              AND CREATIVE CHALLENGES.
            </p>
          </div>

          <div className="competition-gallery">
            {portfolio.competitions.map((item) => (
              <article
                className="gallery-card competition-card"
                key={item.number}
              >
                <div className="gallery-image">
                  <img
                    src={asset(item.image)}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="gallery-image-number">
                    {item.number}
                  </span>
                </div>

                <div className="gallery-card-caption">
                  <span>
                    COMPETITION / {item.number}
                  </span>

                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <span className="scene-number">03 — 10</span>
        </section>

        {/* CERTIFICATIONS */}

        <section className="scene scene-certifications">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">
                CHAPTER 04 / CONTINUOUS LEARNING
              </p>

              <h2>
                CERTIFICATIONS<span>.</span>
              </h2>
            </div>

            <p className="gallery-description">
              KNOWLEDGE GAINED, SKILLS DEVELOPED,
              AND MILESTONES EARNED.
            </p>
          </div>

          <div className="certification-gallery">
            {portfolio.certifications.map((item) => (
              <article
                className="gallery-card certification-card"
                key={item.number}
              >
                <div className="gallery-image">
                  <img
                    src={asset(item.image)}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="gallery-image-number">
                    {item.number}
                  </span>
                </div>

                <div className="gallery-card-caption">
                  <span>
                    CERTIFICATE / {item.number}
                  </span>

                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <span className="scene-number">04 — 10</span>
        </section>

        {/* SKILLS */}

        <section className="scene scene-skills">
          <p className="eyebrow">
            CHAPTER 05 / MY TOOLBOX
          </p>

          <h2 className="skills-title">
            MADE WITH
            <br />
            CURIOSITY.
          </h2>

          <div className="skills-cloud">
            {portfolio.skills.map((skill, index) => (
              <span className="skill-item" key={skill}>
                {skill}

                <sup>
                  {String(index + 1).padStart(2, "0")}
                </sup>
              </span>
            ))}
          </div>

          <span className="scene-number">05 — 10</span>
        </section>

        {/* EXPERIENCE */}

        <section className="scene scene-experience">
          <div className="experience-heading">
            <div>
              <p className="eyebrow">
                CHAPTER 06 / THE EXPERIENCE
              </p>

              <h2>
                WORK
                <br />
                EXPERIENCE<span>.</span>
              </h2>
            </div>
          </div>

          <div className="experience-list">
            {portfolio.experience.map((item) => (
              <article
                className="experience-card"
                key={item.number}
              >
                <img
                  className="experience-image"
                  src={asset(item.image)}
                  alt={item.company}
                  loading="lazy"
                />

                <div className="experience-overlay" />

                <div className="experience-card-content">
                  <span className="experience-index">
                    {item.number}
                  </span>

                  <h3>{item.company}</h3>
                </div>
              </article>
            ))}
          </div>

          <span className="scene-number">06 — 10</span>
        </section>

        {/* FEATURED PROJECTS */}

        <section className="scene scene-projects">
          <div className="projects-header">
            <p className="eyebrow">
              CHAPTER 07 / SELECTED WORKS
            </p>

            <h2>
              FEATURED
              <br />
              PROJECTS<span>.</span>
            </h2>

            <p>
              FOUR PROJECTS. DIFFERENT IDEAS. SHARED PURPOSE.
            </p>
          </div>

          <div className="project-track">
            {portfolio.projects.map((project) => (
              <a
                className="project-card"
                href={project.link}
                key={project.number}
                target={
                  project.link === "#" ? undefined : "_blank"
                }
                rel="noreferrer"
                aria-label={`View ${project.title}`}
              >
                <div className="project-cover">
                  <img
                    src={asset(project.image)}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span className="project-play">↗</span>
                </div>

                <div className="project-meta">
                  <span>
                    {project.number} / {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <span className="project-view">
                    VIEW PROJECT ↗
                  </span>
                </div>
              </a>
            ))}
          </div>

          <span className="scene-number">07 — 10</span>
        </section>

        {/* GRAPHIC DESIGN */}

        <section className="scene scene-design">
          <div className="design-heading">
            <p className="eyebrow">
              CHAPTER 08 / VISUAL EXPERIMENTS
            </p>

            <h2>
              GRAPHIC
              <br />
              DESIGN<span>.</span>
            </h2>

            <p className="design-subtitle">
              A COLLECTION OF VISUAL WORKS,
              ORGANIZED BY CREATIVE CATEGORY.
            </p>
          </div>

          <div className="design-category-grid">
            {portfolio.designCategories.map((category) => (
              <a
                className="design-category"
                key={category.number}
                href={category.link}
                target="_blank"
                rel="noreferrer"
              >
                <div className="design-category-image">
                  <img
                    src={asset(category.image)}
                    alt={category.title}
                    loading="lazy"
                  />

                  <span className="category-count">
                    COLLECTION {category.count}
                  </span>

                  <span className="category-arrow">↗</span>
                </div>

                <div className="design-category-info">
                  <span className="category-number">
                    {category.number}
                  </span>

                  <div>
                    <h3>{category.title}</h3>

                    <p>{category.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <span className="scene-number scene-number-light">
            08 — 10
          </span>
        </section>

        {/* MOTION & STORYTELLING */}

        <section className="scene scene-video">
          <div className="motion-heading">
            <div>
              <p className="eyebrow">
                CHAPTER 09 / MOTION PICTURE
              </p>

              <h2>
                MOTION &
                <br />
                STORYTELLING<span>.</span>
              </h2>
            </div>

            <p>
              FROM FRAME-BY-FRAME ANIMATION
              TO THE ART OF VIDEO EDITING.
              EXPLORE THE WORK BEHIND THE MOTION.
            </p>
          </div>

          <div className="motion-layout">
            <div className="dvd-disc">
              <div className="dvd-center">FD</div>
            </div>

            <div className="motion-grid">
              {portfolio.motionCategories.map((item) => (
                <a
                  className="motion-card"
                  href={item.link}
                  key={item.number}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="motion-preview">
                    <video
                      src={asset(item.video)}
                      poster={asset(item.poster)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />

                    <span className="motion-play">↗</span>

                    <span className="motion-preview-label">
                      PREVIEW / {item.number}
                    </span>
                  </div>

                  <div className="motion-card-info">
                    <span>
                      {item.number} / COLLECTION
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <span className="motion-link">
                      EXPLORE FOLDER ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <span className="scene-number">09 — 10</span>
        </section>

        {/* END CREDITS */}

        <section className="scene scene-contact">
          <div className="credits-content">
            <p className="eyebrow">
              BSIS IV
            </p>

            <h2>
              LET'S MAKE
              <br />
              SOMETHING
              <br />
              <span>HAPPEN.</span>
            </h2>

            <div className="credits-details">
              <p>DESIGNED & PRESENTED BY</p>

              <h3>{portfolio.name}</h3>

              <p>
                INFORMATION SYSTEMS · PROJECT MANAGER · MULTIMEDIA
              </p>
            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=dungcafrancois@gmail.com"
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GET IN TOUCH ↗
            </a>
          </div>

          <span className="scene-number">
            10 — 10
          </span>
        </section>
      </div>
    </main>
  );
}

export default App;

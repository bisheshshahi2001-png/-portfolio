
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  MessageCircle,
  Heart,
  Target,
} from "lucide-react";

import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";

const values = [
  {
    icon: MessageCircle,
    title: "Clear communication",
    text: "I believe asking good questions and sharing progress helps a team do better work.",
  },
  {
    icon: Target,
    title: "Growth mindset",
    text: "I welcome feedback, learn from mistakes, and enjoy improving step by step.",
  },
  {
    icon: Heart,
    title: "Team-first attitude",
    text: "I want to contribute, support teammates, and understand how real products are built.",
  },
];

export default function About() {
  return (
    <main className="page-shell section-shell">
      <SectionHeading
        eyebrow="GET TO KNOW ME"
        title="A little more"
        accent="about me."
        description="The person behind the code — what I'm learning, what motivates me, and where I want to go."
      />

      <div className="about-layout">
        {/* Left: About information */}
        <Reveal className="about-main panel">
          <span className="eyebrow">MY STORY</span>

          <h3>Learning, building, and getting better every day.</h3>

          <p>{profile.about}</p>

          <p>{profile.intro}</p>

          <p>
            Right now, I'm especially interested in joining a team where I can
            work on production-minded features, learn good engineering
            practices, and understand the full development lifecycle.
          </p>
          <br />
          <div className="about-facts">
            <div className="fact-card">
              <GraduationCap />
              <div>
                <small>EDUCATION</small>
                <strong>{profile.education}</strong>
              </div>
            </div>
          </div>
          <br/>
          <a className="text-link" href={`mailto:${profile.email}`}>
            I'd love to connect <span>↗</span>
          </a>
        </Reveal>

        {/* Right: Portrait and personal details */}
        <Reveal delay={0.15} className="about-side">

          <motion.div
            className="about-portrait-card"
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="portrait-glow" />

            <span className="portrait-label">
              <span className="pulse-dot" />
              A LITTLE ABOUT ME
            </span>

            <motion.img
              src="/photo3.png"
              alt="Portrait of Bishesh Shahi"
              className="about-portrait"
              whileHover={{ scale: 1.035 }}
              transition={{ duration: 0.35 }}
            />

            <div className="portrait-caption">
              <span>BUILDING. LEARNING. CREATING.</span>
              <strong>Bishesh Shahi</strong>
            </div>
          </motion.div>

          
        </Reveal>
      </div>

      {/* Personal values */}
      <div className="values-grid">
        {values.map((value, i) => (
          <motion.article
            className="value-card"
            key={value.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -5 }}
          >
            <value.icon />
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </motion.article>
        ))}
      </div>
    </main>
  );
}

import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building web applications using React, Tailwind CSS, Python, and SQL.",
  },
  {
    icon: Rocket,
    title: "Project Experience",
    description:
      "Delivered projects like Hirelings, Eloria, and EMS with clean, efficient code.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Worked closely with peers and mentors during projects and QSpiders training.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Always exploring new technologies, frameworks, and best practices in web development.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Turning ideas into code,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one project at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I’m Dheeraj Sahu, a Full Stack Developer trained at QSpiders, with hands-on experience in React, Tailwind CSS, Python, and SQL. I focus on building practical web solutions that solve real-world problems.
              </p>
              <p>
                I have worked on college projects like <strong>Hirelings</strong>, a platform connecting labor workers with job providers, <strong>Eloria</strong>, a web-based project management tool, and <strong>EMS</strong>, an employee management system. These projects helped me gain real-world coding, teamwork, and problem-solving experience.
              </p>
              <p>
                Outside of coding, I enjoy exploring new technologies, contributing to open-source, and continuously improving my skills as a developer.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I aim to create web applications that are efficient, scalable, and user-friendly — projects that users appreciate and developers enjoy maintaining."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
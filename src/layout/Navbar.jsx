import React from "react";
import Button from "../Components/Button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Project" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

export const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-50">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
    <a
  href="#home"
  className="text-xl font-bold tracking-tight hover:text-primary transition-all duration-300"
>
  &lt;<span className="text-primary">DS</span>/&gt;
  <span className="ml-2 hidden sm:inline">Dheeraj Sahu</span>
</a>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full bg-surface"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div>
          <Button />
        </div>
      </nav>
    </header>
  );
};
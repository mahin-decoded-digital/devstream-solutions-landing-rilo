import React, { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useUIStore } from "@/store/useUIStore";
import { cn } from "@/lib/utils";
import { Menu, X, Code, Check, ArrowRight, Globe, LayoutDashboard, Shield, Send, Users, Star, Mail } from "lucide-react";

//--- Portfolio Data ---//
const portfolioItems = [
  {
    id: "1",
    title: "Fintech SaaS Dashboard",
    category: "Web Application",
    imageUrl: "https://placehold.co/600x400/1a2235/19e3fd?text=Fintech+SaaS",
    tags: ["React", "Tailwind", "API"]
  },
  {
    id: "2",
    title: "Retail POS Mobile App",
    category: "Mobile Solution",
    imageUrl: "https://placehold.co/600x400/18213a/19e3fd?text=Retail+POS",
    tags: ["iOS", "Android", "Flutter"]
  },
  {
    id: "3",
    title: "Enterprise Resource Suite",
    category: "Enterprise Software",
    imageUrl: "https://placehold.co/600x400/15202b/19e3fd?text=ERP+Suite",
    tags: [".NET", "Azure", "Database"]
  },
  {
    id: "4",
    title: "Healthcare Patient Portal",
    category: "Web Application",
    imageUrl: "https://placehold.co/600x400/181f2c/19e3fd?text=Patient+Portal",
    tags: ["React", "Node.js", "Compliance"]
  }
];

//--- Scroll Section IDs ---//
const sectionIds = ["home", "services", "process", "portfolio", "contact"] as const;

type SectionId = typeof sectionIds[number];

//--- Smooth Scrolling Helper ---//
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

//--- Navbar ---//
function Navbar() {
  const isMobileMenuOpen = useUIStore((s) => s.isMobileMenuOpen);
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu);
  const closeMobileMenu = useUIStore((s) => s.closeMobileMenu);
  const activeSection = useUIStore((s) => s.activeSection);

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      let found: string = "home";
      for (let id of sectionIds) {
        const section = document.getElementById(id);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY - 80;
          if (window.scrollY >= top) {
            found = id;
          }
        }
      }
      useUIStore.getState().setActiveSection(found);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border py-0">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg text-primary select-none">
          <span className="h-7 w-7 rounded bg-[#0c1425] flex items-center justify-center shadow" style={{backgroundColor: '#181f2c'}}>
            <Code className="w-5 h-5 text-cyan-400" />
          </span>
          <span className="bg-gradient-to-r from-[#0bbfcf] via-[#19e3fd] to-[#00cccc] bg-clip-text text-transparent">DevStream Technologies</span>
        </a>
        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {sectionIds.map((id) => (
            <button
              key={id}
              className={cn(
                "transition-colors hover:text-cyan-400 px-1 py-1 capitalize border-b-2 border-transparent", 
                activeSection === id && "text-cyan-400 border-b-cyan-400"
              )}
              onClick={() => scrollToSection(id)}
            >
              {id === 'home' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
        {/* Mobile menu toggle */}
        <button className="md:hidden p-2 focus:outline-none" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
        </button>
        {/* Mobile navigation drawer */}
        <nav
          className={cn(
            "fixed top-0 left-0 w-full h-full bg-background bg-opacity-95 backdrop-blur-lg z-50 flex flex-col items-center pt-24 gap-8 transition-all duration-200 md:hidden",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
          )}
        >
          {sectionIds.map((id) => (
            <button
              key={id}
              className={cn(
                "text-lg transition hover:text-cyan-400 capitalize border-b-2 border-transparent", 
                activeSection === id && "text-cyan-400 border-b-cyan-400"
              )}
              onClick={() => { scrollToSection(id); closeMobileMenu(); }}
            >
              {id === 'home' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

//--- Hero Section ---//
function Hero() {
  return (
    <section
      id="home"
      className="min-h-[75vh] flex flex-col justify-center items-center px-4 pb-14 pt-20 bg-gradient-to-b from-[#181f2c] to-[#1a2235] text-center"
    >
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-[#1cbeec] bg-clip-text text-transparent mb-5 tracking-tight">
        Architecting Digital Excellence
      </h1>
      <p className="text-md sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto font-medium">
        DevStream Technologies delivers innovative and scalable software, apps, and enterprise solutions for the modern world. Your vision, powered by our engineering.
      </p>
      <Button
        size="lg"
        onClick={() => scrollToSection("contact")}
        className="bg-cyan-400 text-white hover:bg-cyan-500 rounded-lg text-lg font-semibold shadow-lg px-8 py-3"
      >
        Get Started
      </Button>
    </section>
  );
}

//--- Services Section ---//
const servicesData = [
  {
    icon: <LayoutDashboard className="w-8 h-8 text-cyan-400 mb-2" />,
    title: "Web Application Development",
    desc: "Modern, secure, and scalable web portals and business apps built on the latest frameworks."
  },
  {
    icon: <Globe className="w-8 h-8 text-cyan-400 mb-2" />,
    title: "Mobile Solutions (iOS / Android)",
    desc: "End-to-end mobile apps for iOS and Android, crafted natively or with cross-platform toolkits."
  },
  {
    icon: <Shield className="w-8 h-8 text-cyan-400 mb-2" />,
    title: "Custom Enterprise Software",
    desc: "Robust enterprise platforms that streamline business workflows, data, and analytics."
  },
];
function Services() {
  return (
    <section id="services" className="py-16 bg-[#181f2c] border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-bold mb-2 text-white">Our Services</h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          From custom web apps to end-to-end mobile and enterprise software, DevStream delivers crafted digital solutions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {(servicesData ?? []).map((svc) => (
            <Card key={svc.title} className="bg-[#20283c] border-none group shadow-lg hover:shadow-cyan-400/10 transition shadow">
              <CardHeader className="items-center">
                {svc.icon}
                <CardTitle className="text-lg text-white mb-1 text-center">{svc.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground text-center">{svc.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

//--- Our Process ---//
const processData = [
  {
    title: "Discovery",
    desc: "We listen, research, and map out objectives, requirements, and success metrics.",
    icon: <Check className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "Design",
    desc: "Wireframes & UI/UX prototyping that focus on usability, visual identity, and experience.",
    icon: <Check className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "Development",
    desc: "Agile coding, integrations, and rigorous QA to ensure bulletproof performance.",
    icon: <Check className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "Deployment",
    desc: "Seamless launches, devops, and ongoing support for secure, stable solutions.",
    icon: <Check className="w-6 h-6 text-cyan-400" />
  },
];
function OurProcess() {
  return (
    <section id="process" className="py-16 bg-gradient-to-b from-[#181f2c] via-[#1a2235] to-[#20283c]">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold mb-2 text-white">Our Process</h2>
        <p className="text-muted-foreground mb-10">A transparent, agile, and collaborative approach—every step designed for your success.</p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
          {(processData ?? []).map((step, idx) => (
            <Card key={step.title} className="flex-1 bg-[#222a3d] relative border-cyan-800 overflow-visible group">
              <CardHeader className="flex-row items-center gap-3 p-4 pb-2">
                {step.icon}
                <CardTitle className="text-white text-base">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-2 text-sm text-muted-foreground min-h-[68px]">
                {step.desc}
              </CardContent>
              {idx < processData.length - 1 && (
                <span className="absolute top-1/2 right-[-18px] md:right-[-12px] hidden md:block">
                  <ArrowRight className="w-8 h-8 text-cyan-400/40" />
                </span>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

//--- Portfolio Gallery ---//
function Portfolio() {
  return (
    <section id="portfolio" className="py-16 bg-[#181f2c] border-b border-border">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold mb-2 text-white">Portfolio</h2>
        <p className="text-muted-foreground mb-10">A showcase of our recent projects.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {(portfolioItems ?? []).length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">No projects yet. Contact us to be our first case study!</p>
          ) : (
            (portfolioItems ?? []).map((project) => (
              <div
                key={project.id}
                className="rounded-lg overflow-hidden bg-[#20283c] shadow relative group transition hover:shadow-xl border border-transparent hover:border-cyan-400"
                tabIndex={0}
                aria-label={project.title}
              >
                <div className="aspect-[3/2] overflow-hidden relative">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="object-cover w-full h-full scale-100 group-hover:scale-105 group-hover:opacity-80 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="group-hover:opacity-100 group-focus:opacity-100 opacity-0 absolute inset-0 bg-[#181f2c]/80 flex flex-col items-center justify-center text-center transition-opacity duration-200">
                    <h3 className="text-xl font-bold text-cyan-400 mb-2">{project.title}</h3>
                    <span className="inline-flex flex-wrap gap-2 justify-center">
                      {(project.tags ?? []).map((tag) => (
                        <span key={tag} className="bg-cyan-400/20 text-cyan-300 text-xs rounded px-2 py-1 font-medium capitalize">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm font-semibold text-white mb-1">{project.category}</div>
                  <span className="text-xs text-muted-foreground">{project.title}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

//--- Contact Form & Section ---//
function validateEmail(email: string) {
  // Simple email regex (not bulletproof)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function Contact() {
  const formStatus = useUIStore((s) => s.formStatus);
  const setFormStatus = useUIStore((s) => s.setFormStatus);
  const nameRef = useRef<HTMLInputElement>(null);

  const [fields, setFields] = React.useState({
    name: "",
    email: "",
    projectType: "",
    message: ""
  });

  const [errors, setErrors] = React.useState<{ [k: string]: string }>({});

  useEffect(() => {
    if (formStatus === "success") {
      setTimeout(() => {
        setFormStatus("idle");
        setFields({ name: "", email: "", projectType: "", message: "" });
        setErrors({});
      }, 2000);
    }
  }, [formStatus, setFormStatus]);

  function validate() {
    const nextErrors: typeof errors = {};
    if (!fields.name.trim()) nextErrors.name = "Name is required.";
    if (!fields.email.trim()) nextErrors.email = "Email is required.";
    else if (!validateEmail(fields.email)) nextErrors.email = "Invalid email address.";
    if (!fields.projectType.trim()) nextErrors.projectType = "Please specify a project type.";
    if (!fields.message.trim()) nextErrors.message = "Message is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFields(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(e2 => ({ ...e2, [e.target.name]: "" }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setFormStatus("error");
      return;
    }
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 1000); // simulate async
  }

  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-[#1a2235] via-[#181f2c] to-[#151a24] min-h-[60vh]">
      <div className="container mx-auto max-w-2xl px-4">
        <h2 className="text-3xl font-bold mb-2 text-white">Contact Us</h2>
        <p className="text-muted-foreground mb-8">Ready to start your project? Share your needs below—we'll reach out quickly!</p>
        <form
          className="bg-[#222a3d] rounded-lg p-6 md:p-8 shadow-lg border border-cyan-800/10 flex flex-col gap-5"
          autoComplete="off"
          onSubmit={handleSubmit}
          noValidate
        >
          <div>
            <label className="text-white block mb-1" htmlFor="name">Full Name</label>
            <Input
              id="name"
              name="name"
              value={fields.name}
              onChange={handleChange}
              ref={nameRef}
              autoFocus
              className="bg-background placeholder:text-muted-foreground"
              placeholder="Your Name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "err-name" : undefined}
            />
            {!!errors.name && (
              <span className="text-xs text-destructive mt-1 block" id="err-name">{errors.name}</span>
            )}
          </div>
          <div>
            <label className="text-white block mb-1" htmlFor="email">Email</label>
            <Input
              id="email"
              name="email"
              type="email"
              value={fields.email}
              onChange={handleChange}
              className="bg-background placeholder:text-muted-foreground"
              placeholder="you@email.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
            />
            {!!errors.email && (
              <span className="text-xs text-destructive mt-1 block" id="err-email">{errors.email}</span>
            )}
          </div>
          <div>
            <label className="text-white block mb-1" htmlFor="projectType">Project Type</label>
            <Input
              id="projectType"
              name="projectType"
              value={fields.projectType}
              onChange={handleChange}
              className="bg-background placeholder:text-muted-foreground"
              placeholder="e.g., Mobile App, Web SaaS, ERP..."
              aria-invalid={!!errors.projectType}
              aria-describedby={errors.projectType ? "err-type" : undefined}
            />
            {!!errors.projectType && (
              <span className="text-xs text-destructive mt-1 block" id="err-type">{errors.projectType}</span>
            )}
          </div>
          <div>
            <label className="text-white block mb-1" htmlFor="message">Message</label>
            <Textarea
              id="message"
              name="message"
              value={fields.message}
              onChange={handleChange}
              className="bg-background placeholder:text-muted-foreground"
              placeholder="Tell us about your project goals, timeline, and budget."
              rows={4}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "err-msg" : undefined}
            />
            {!!errors.message && (
              <span className="text-xs text-destructive mt-1 block" id="err-msg">{errors.message}</span>
            )}
          </div>
          <Button
            type="submit"
            size="lg"
            className="bg-cyan-400 text-white hover:bg-cyan-500 shadow rounded-lg font-semibold text-lg mt-3 flex items-center gap-2 justify-center"
            disabled={formStatus === "submitting" || formStatus === "success"}
          >
            {formStatus === "submitting" && <span className="animate-spin"><Send className="w-4 h-4" /></span>}
            {formStatus === "success" ? <Check className="w-5 h-5 mr-1 text-white" /> : null}
            {formStatus === "success" ? "Message Sent" : "Submit"}
          </Button>
          {formStatus === "success" && (
            <div className="text-green-400 bg-green-900/10 rounded p-2 text-center text-sm mt-2">
              Thank you! We'll reach out to you shortly.
            </div>
          )}
          {formStatus === "error" && Object.keys(errors).length > 0 && (
            <div className="text-destructive bg-destructive/10 rounded p-2 text-center text-sm mt-2">
              Please correct the errors above and try again.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

//--- Footer ---//
function Footer() {
  return (
    <footer className="pt-12 pb-8 px-4 bg-[#161b25] text-white border-t border-border">
      <div className="container max-w-6xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-6 md:gap-0">
        <div className="flex items-center gap-2 text-cyan-400 text-lg font-bold pb-2 md:pb-0">
          <span className="h-7 w-7 rounded bg-[#0c1425] flex items-center justify-center shadow" style={{backgroundColor:'#181f2c'}}>
            <Code className="w-4 h-4 text-cyan-400" />
          </span>
          DevStream Technologies
        </div>
        <div className="flex items-center gap-6">
          <a target="_blank" rel="noopener noreferrer" href="mailto:hello@devstream.tech" className="text-muted-foreground hover:text-cyan-400" aria-label="Email">
            <Mail className="w-5 h-5" />
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://devstream.tech" className="text-muted-foreground hover:text-cyan-400" aria-label="Website">
            <Globe className="w-5 h-5" />
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://linkedin.com/" className="text-muted-foreground hover:text-cyan-400" aria-label="LinkedIn">
            <Users className="w-5 h-5" />
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://twitter.com/" className="text-muted-foreground hover:text-cyan-400" aria-label="Social">
            <Star className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="container mx-auto max-w-6xl text-xs text-muted-foreground mt-6 text-center md:text-left">
        &copy; {new Date().getFullYear()} DevStream Technologies. All rights reserved.
      </div>
    </footer>
  );
}

//--- Main App Layout ---//
export default function App() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full font-sans">
      <Navbar />
      <Hero />
      <Services />
      <OurProcess />
      <Portfolio />
      <Contact />
      <Footer />
    </main>
  );
}
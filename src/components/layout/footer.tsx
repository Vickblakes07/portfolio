import Link from "next/link";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Code2 className="h-6 w-6 text-primary" />
              <span>olatunji victor</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Full-stack developer building modern, accessible, and performant web experiences.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground">About</a></li>
              <li><a href="#projects" className="hover:text-foreground">Projects</a></li>
              <li><a href="#services" className="hover:text-foreground">Services</a></li>
              <li><a href="#contact" className="hover:text-foreground">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com/Vickblakes07" aria-label="GitHub" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/in/olatunji-victor" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                 href="mailto:victorolatunji17@gmail.com"
                   aria-label="Email"
                     className="text-muted-foreground hover:text-foreground"
                      >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} OlatunjiVictor.
        </div>
      </div>
    </footer>
  );
}

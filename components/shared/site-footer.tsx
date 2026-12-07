import { homepageContent } from "@/lib/site-content";

const FOOTER_COPYRIGHT = `© ${new Date().getFullYear()} ALL RIGHTS RESERVED.`;

export function SiteFooter() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant" id="contact">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto gap-8">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <span className="font-headline-lg text-headline-lg font-bold text-primary">{homepageContent.brand}</span>
          <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            {FOOTER_COPYRIGHT}
          </p>
          <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            Built with Next.js ·{" "}
            <a
              className="text-primary hover:underline"
              href="https://github.com/miqbalhamdani/about-me"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source on GitHub
            </a>
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {homepageContent.footer.links.map((link) => (
            <a
              key={link.label}
              className="tap-target font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import { EMAIL, socials } from "@/lib/site";

const icons = { GitHub: FiGithub, LinkedIn: FiLinkedin, X: FiTwitter } as const;

export default function Footer() {
  return (
    <footer className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-5 px-6 pb-10 pt-16 text-center">
      <div className="flex items-center gap-2">
        {socials.map(({ label, href }) => {
          const Icon = icons[label];
          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid size-11 place-items-center rounded-full text-tide transition-colors hover:bg-foam/10 hover:text-foam"
            >
              <Icon className="size-[18px]" />
            </a>
          );
        })}
        <a
          href={`mailto:${EMAIL}`}
          aria-label="Email"
          className="grid size-11 place-items-center rounded-full text-tide transition-colors hover:bg-foam/10 hover:text-foam"
        >
          <FiMail className="size-[18px]" />
        </a>
      </div>
      <p className="text-sm text-drift">
        Designed and built by Abdullah Al Mohaymen Rafi.
      </p>
    </footer>
  );
}

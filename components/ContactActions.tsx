import { EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { contactLinks } from "@/data/contact";

const contactIcons = {
  واتساب: WhatsappLogo,
  إيميل: EnvelopeSimple,
} as const;

export function ContactActions() {
  const iconLinks = contactLinks.filter((link) => link.label in contactIcons);
  const textLinks = contactLinks.filter((link) => !(link.label in contactIcons));

  return (
    <div className="flex flex-col items-center gap-4 sm:items-end">
      <div className="flex items-center gap-2" aria-label="التواصل المباشر">
        {iconLinks.map((link) => {
          const Icon = contactIcons[link.label as keyof typeof contactIcons];
          return (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={`تواصل عبر ${link.label}`}
              className="focus-ring group inline-flex min-h-11 items-center gap-2 rounded-[14px] border border-white/[0.09] bg-white/[0.045] px-3.5 text-sm font-medium text-[#c8d7e8] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_10px_30px_rgba(0,20,40,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-cyan-100/20 hover:bg-white/[0.075] hover:text-white active:translate-y-0 active:scale-[0.98]"
            >
              <Icon size={19} weight="light" aria-hidden="true" className="text-cyan-100/75 transition group-hover:text-cyan-50" />
              <span>{link.label}</span>
            </a>
          );
        })}
      </div>

      <nav aria-label="روابط التواصل الأخرى" className="flex flex-wrap justify-center gap-5 sm:justify-end">
        {textLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-md text-sm text-[var(--muted)] transition hover:text-cyan-50"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

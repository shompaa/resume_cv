import { useEffect, useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from 'kozue-ui';
import { labels, langs, path, type Lang } from '../i18n';

// Banderas en SVG: Windows no dibuja los emojis de banderas.
const flags: Record<Lang, React.ReactNode> = {
  es: (
    <>
      <path fill="#fff" d="M0 0h30v10H0z" />
      <path fill="#d52b1e" d="M0 10h30v10H0z" />
      <path fill="#0039a6" d="M0 0h10v10H0z" />
      <path fill="#fff" d="m5 2 .7 2.1h2.2L6.100 5.400l.7 2.100L5 6.200 3.200 7.500l.7-2.100-1.800-1.300h2.200z" />
    </>
  ),
  en: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path stroke="#b22234" strokeWidth="1.55" d="M0 .8h30M0 3.9h30M0 7h30M0 10h30M0 13h30M0 16.1h30M0 19.2h30" />
      <path fill="#3c3b6e" d="M0 0h14v10.8H0z" />
    </>
  ),
  ja: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <circle cx="15" cy="10" r="6" fill="#bc002d" />
    </>
  ),
};

const Flag = ({ lang }: { lang: Lang }) => (
  <svg viewBox="0 0 30 20" aria-hidden="true" className="h-3.5 w-[21px] shrink-0 rounded-[2px]">
    {flags[lang]}
  </svg>
);

interface Props {
  lang: Lang;
  links: { label: string; href: string }[];
  menuLabel: string;
}

export default function Header({ lang, links, menuLabel }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed left-1/2 top-2 z-30 flex h-12 w-[min(1000px,calc(100%-32px))] -translate-x-1/2 items-center justify-between gap-3 rounded-xl border border-input bg-card/80 pl-4 pr-3 shadow-[0_10px_34px_-12px,inset_0_1px_0_rgba(255,255,255,.07)] shadow-highlight/30 backdrop-blur-[11px]">
      <a href="#inicio" className="flex items-center gap-2.5 whitespace-nowrap font-bold text-foreground">
        <span aria-hidden="true" className="font-black tracking-[-3px] text-highlight">&lt;/&gt;</span>
        Nicolás
      </a>
      <nav
        onClick={() => setOpen(false)}
        className={`flex gap-[22px] text-[.85rem] text-foreground/85 max-[800px]:absolute max-[800px]:right-0 max-[800px]:top-14 max-[800px]:w-[220px] max-[800px]:flex-col max-[800px]:gap-3 max-[800px]:rounded-[10px] max-[800px]:border max-[800px]:border-input max-[800px]:bg-card max-[800px]:p-3.5 ${open ? '' : 'max-[800px]:hidden'}`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={active === l.href ? 'location' : undefined}
            className="relative transition-colors duration-200 hover:text-foreground aria-[current=location]:text-foreground aria-[current=location]:after:absolute aria-[current=location]:after:inset-x-0 aria-[current=location]:after:-bottom-1.5 aria-[current=location]:after:h-0.5 aria-[current=location]:after:rounded-full aria-[current=location]:after:bg-primary-text"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger className="flex items-center gap-2 whitespace-nowrap rounded-[7px] border border-border bg-card px-2.5 py-1.5 text-[.8rem] text-foreground">
            <Flag lang={lang} />
            {labels[lang]}
            <span aria-hidden="true" className="text-muted-foreground">▾</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {langs.map((l) => (
              <DropdownMenuItem key={l} asChild>
                <a href={path(l)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} className={`flex gap-2.5 ${l === lang ? 'font-bold' : ''}`}>
                  <Flag lang={l} />
                  {labels[l]}
                </a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <button
          type="button"
          aria-label={menuLabel}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="hidden rounded-[7px] border border-border bg-card px-2.5 py-1.5 text-foreground max-[800px]:block"
        >
          ☰
        </button>
      </div>
    </header>
  );
}

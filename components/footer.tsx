import { GithubIcon } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F1F23] bg-[#0A0A0B]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[#00D9A3] text-lg font-bold">▸</span>
              <span className="font-semibold text-[#F5F5F7]">AgentWorkroom</span>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              Sistema operativo personal de IA. Local-first, agnóstico de modelo,
              open-source. Construido por{" "}
              <a
                href="https://github.com/devjaime"
                className="text-[#F5F5F7] hover:text-[#00D9A3] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                @devjaime
              </a>{" "}
              en Santiago, Chile.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://github.com/devjaime/AgentWorkroom"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://twitter.com/devjaime"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors font-bold text-sm"
                aria-label="Twitter/X"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-[#F5F5F7] mb-4">Proyecto</h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "GitHub", href: "https://github.com/devjaime/AgentWorkroom" },
                { label: "Changelog", href: "/changelog" },
                { label: "Documentación", href: "/docs" },
                { label: "Blog", href: "/blog" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#F5F5F7] mb-4">Comunidad</h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Issues", href: "https://github.com/devjaime/AgentWorkroom/issues" },
                { label: "Discussions", href: "https://github.com/devjaime/AgentWorkroom/discussions" },
                { label: "Contributing", href: "https://github.com/devjaime/AgentWorkroom/blob/main/CONTRIBUTING.md" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1F1F23] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A1A1AA] font-mono">
            © {year} Jaime Hernández · MIT License
          </p>
          <p className="text-xs text-[#A1A1AA] font-mono italic">
            "Algunas cosas dependen de nosotros, otras no." — Epicteto
          </p>
        </div>
      </div>
    </footer>
  );
}

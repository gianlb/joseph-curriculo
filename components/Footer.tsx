import { Linkedin, Instagram, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-paper px-6 py-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 border-t border-line pt-12 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy font-display text-base text-paper">
                J
              </span>
              <span className="font-display text-lg text-navy-deep">Joseph Mentoria</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Mentoria de carreira personalizada para profissionais que querem
              entrar e crescer na indústria de tecnologia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:flex sm:gap-16">
            <div>
              <p className="text-sm font-semibold text-navy-deep">Contato</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  hello@mentora.example
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <a
                    href="https://wa.me/+5511963991859"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-navy-deep"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-navy-deep">Redes</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                <li className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                  <a href="#" className="hover:text-navy-deep">
                    LinkedIn
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="h-4 w-4" strokeWidth={1.75} />
                  <a href="#" className="hover:text-navy-deep">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Joseph Mentoria. Todos os direitos reservados.</p>
          <p>Feito para profissionais construindo seu próximo capítulo em tecnologia.</p>
        </div>
      </div>
    </footer>
  );
}

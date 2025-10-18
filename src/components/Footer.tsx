import { Instagram, Phone, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-black text-primary mt-20 border-t-4 border-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">{t("footer.brand")}</h3>
            <p className="text-primary text-sm leading-relaxed">{t("footer.brandDesc")}</p>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-primary">{t("footer.quickLinks")}</h4>
            <nav className="flex flex-col space-y-2">
              {[
                { href: "/", label: t("footer.home") },
                { href: "/products", label: t("footer.products") },
                { href: "/about", label: t("footer.about") },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-primary hover:text-primary hover:translate-x-1 transition-all text-sm flex items-center group"
                >
                  <span className="w-0 h-px bg-primary group-hover:w-4 transition-all mr-0 group-hover:mr-2"></span>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-primary">{t("footer.contact")}</h4>
            <div className="space-y-3">
              <a
                href="tel:+998958404443"
                className="flex items-center space-x-3 text-primary hover:text-primary transition-colors text-sm group"
              >
                <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+998 95 840 44 43</span>
              </a>
              <a
                href="tel:+998770664343"
                className="flex items-center space-x-3 text-primary hover:text-primary transition-colors text-sm group"
              >
                <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+998 77 066 43 43</span>
              </a>
              <a
                href="tel:+998950724443"
                className="flex items-center space-x-3 text-primary hover:text-primary transition-colors text-sm group"
              >
                <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+998 95 072 44 43</span>
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-primary">{t("footer.followUs")}</h4>
            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/lebem.uz_official"
                className="p-3 bg-primary/10 hover:bg-primary hover:text-foreground rounded-full transition-all duration-300 hover:scale-110 hover:shadow-gold"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/+998958404443"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary/10 hover:bg-primary hover:text-foreground rounded-full transition-all duration-300 hover:scale-110 hover:shadow-gold"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary text-sm">&copy; {new Date().getFullYear()} LEBEM.UZ. All rights reserved.</p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-primary hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

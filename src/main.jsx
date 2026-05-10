import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { civilizations, socialLinks } from './data';
import './styles.css';

function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -80px 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function useParallax() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrame;
    const onScroll = () => {
      animationFrame = requestAnimationFrame(() => setOffset(window.scrollY * 0.08));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return offset;
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mx-auto max-w-3xl text-center" data-reveal>
      <p className="tracking-label mb-5 text-xs font-semibold uppercase text-antique/80">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight text-vellum md:text-6xl">{title}</h2>
      {children && <p className="mt-6 text-base leading-8 text-stone md:text-lg">{children}</p>}
    </div>
  );
}

function Hero() {
  const offset = useParallax();

  return (
    <header className="relative flex min-h-screen items-center overflow-hidden bg-ink px-6 py-20 text-vellum">
      <div
        className="absolute inset-0 opacity-90"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(183,155,91,0.22),transparent_22%),radial-gradient(circle_at_20%_75%,rgba(20,50,74,0.34),transparent_32%),linear-gradient(135deg,#070708_0%,#121214_46%,#0d1b2a_100%)]" />
        <div className="manuscript-texture absolute inset-0" />
      </div>
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <nav className="absolute left-0 right-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-sm text-vellum/75">
        <a href="#inicio" className="font-serif text-xl tracking-[0.28em] text-vellum" aria-label="Inicio de Similis">
          SIMILIS
        </a>
        <a href="#redes" className="rounded-full border border-vellum/15 px-4 py-2 transition hover:border-antique/60 hover:text-antique">
          Redes del autor
        </a>
      </nav>

      <div id="inicio" className="relative z-10 mx-auto max-w-6xl pt-16 text-center" data-reveal>
        <p className="tracking-label mb-8 text-xs font-semibold uppercase text-antique/80">
          Una saga de fantasía histórica de A. M. Aragonés
        </p>
        <h1 className="font-serif text-7xl font-medium leading-none tracking-[0.12em] text-vellum drop-shadow-2xl sm:text-8xl md:text-[11rem]">
          SIMILIS
        </h1>
        <p className="mt-5 font-serif text-3xl italic text-silvered md:text-5xl">Pluma y Espada</p>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-stone md:text-xl">
          Cuando las alas aparecen en la piedra, la historia deja de ser memoria y se convierte en advertencia.
        </p>
        <a
          href="#saga"
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-antique/40 bg-vellum/[0.03] px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-vellum backdrop-blur transition duration-500 hover:border-antique hover:bg-antique/10 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-antique/60"
        >
          Descubrir la saga
          <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}

function SagaSection() {
  return (
    <section id="saga" className="relative bg-ink px-6 py-28 md:py-36">
      <div className="absolute inset-0 bg-radial-gold opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="tracking-label mb-5 text-xs font-semibold uppercase text-antique/80">Sobre la saga</p>
          <h2 className="font-serif text-4xl leading-tight text-vellum md:text-6xl">
            La historia antigua tiene grietas. Similis escucha lo que respira dentro.
          </h2>
        </div>
        <div className="space-y-7 text-lg leading-9 text-stone" data-reveal>
          <p>
            <strong className="font-medium text-vellum">Similis</strong> es una saga de fantasía histórica donde épocas distantes,
            imperios extinguidos y culturas aparentemente inconexas se reconocen bajo un mismo signo: la aparición persistente de seres alados.
          </p>
          <p>
            Entre códices, campañas militares, templos inundados y relatos prohibidos, <em>Pluma y Espada</em> traza un mapa de símbolos repetidos
            a lo largo de la humanidad. Nada se presenta como casualidad: cada mito es una puerta; cada ruina, una confesión.
          </p>
          <p>
            La saga no reescribe el pasado: lo ilumina con una llama tenue, revelando aquello que las civilizaciones aprendieron a nombrar como dios,
            monstruo, mensajero o presagio.
          </p>
        </div>
      </div>
    </section>
  );
}

function Civilizations() {
  return (
    <section className="bg-obsidian px-6 py-28 md:py-36">
      <SectionHeader eyebrow="Mundos y civilizaciones" title="Cuatro umbrales hacia un mismo enigma">
        Cada territorio de Similis posee su propio pulso visual: mármol imperial, arena ritual, abismo atlante y ruinas sin nombre.
      </SectionHeader>
      <div className="mx-auto mt-16 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
        {civilizations.map((item) => (
          <article
            key={item.title}
            className="group relative min-h-[350px] overflow-hidden rounded-[2rem] border border-vellum/10 bg-vellum/[0.035] p-7 shadow-2xl transition duration-500 hover:-translate-y-2 hover:border-antique/40"
            data-reveal
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80 transition group-hover:opacity-100`} aria-hidden="true" />
            <div className="manuscript-texture absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <span className="text-5xl text-antique/80" aria-hidden="true">{item.icon}</span>
                <p className="tracking-label mt-8 text-[0.65rem] font-semibold uppercase text-antique/70">{item.label}</p>
                <h3 className="mt-3 font-serif text-3xl text-vellum">{item.title}</h3>
              </div>
              <p className="mt-10 text-sm leading-7 text-stone">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WingedMystery() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-28 md:py-40">
      <div className="absolute inset-0 bg-radial-blue" aria-hidden="true" />
      <div className="absolute left-1/2 top-20 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-antique/10 blur-[1px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl text-center" data-reveal>
        <p className="tracking-label mb-6 text-xs font-semibold uppercase text-antique/80">El misterio de los alados</p>
        <h2 className="font-serif text-5xl leading-tight text-vellum md:text-7xl">
          Alas en el mito. Alas en la fe. Alas en la piedra.
        </h2>
        <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-stone">
          De los relieves funerarios a las visiones proféticas, de criaturas tutelares a heraldos del fin, la humanidad ha repetido una silueta
          con obstinación casi imposible. Similis convierte esa repetición en una pregunta: ¿y si todos los relatos apuntaran al mismo origen?
        </p>
      </div>
      <div className="relative mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        {['Símbolos que sobreviven a sus lenguas', 'Religiones separadas por mares y siglos', 'Un hilo invisible bajo cada imperio'].map((text) => (
          <div key={text} className="rounded-[1.5rem] border border-silvered/10 bg-black/20 p-6 text-center backdrop-blur-sm" data-reveal>
            <div className="mx-auto mb-5 h-px w-20 bg-gradient-to-r from-transparent via-antique to-transparent" aria-hidden="true" />
            <p className="font-serif text-2xl text-vellum">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Author() {
  return (
    <section className="bg-basalt px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-vellum/10 bg-gradient-to-br from-stone/20 via-obsidian to-abyss shadow-blueglow" data-reveal>
          <div className="manuscript-texture absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-8 rounded-[1.5rem] border border-antique/15" aria-hidden="true" />
          <div className="absolute bottom-8 left-8 right-8 text-center">
            <p className="font-serif text-3xl text-vellum">Fotografía del autor</p>
            <p className="mt-2 text-sm text-stone">Placeholder reemplazable</p>
          </div>
        </div>
        <div data-reveal>
          <p className="tracking-label mb-5 text-xs font-semibold uppercase text-antique/80">Sobre el autor</p>
          <h2 className="font-serif text-4xl leading-tight text-vellum md:text-6xl">
            Antonio Ángel Martínez Aragonés
          </h2>
          <p className="mt-3 font-serif text-2xl italic text-silvered">A. M. Aragonés</p>
          <div className="mt-8 space-y-6 text-lg leading-9 text-stone">
            <p>
              Autor de sensibilidad histórica y pulso fantástico, A. M. Aragonés concibe <em>Similis</em> como una arquitectura de ecos: una obra donde
              el rigor de las antiguas civilizaciones convive con el asombro de lo imposible.
            </p>
            <p>
              Su imaginario se alimenta de manuscritos, símbolos arqueológicos, leyendas mediterráneas y preguntas que la historia oficial rara vez
              se permite formular en voz alta. En su narrativa, la épica no nace del ruido, sino de la revelación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Socials() {
  return (
    <section id="redes" className="bg-ink px-6 py-28 md:py-36">
      <SectionHeader eyebrow="Redes sociales" title="Seguir la estela de Similis">
        Enlaces preparados como placeholders para conectar la web con la presencia editorial del autor.
      </SectionHeader>
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="group rounded-3xl border border-vellum/10 bg-vellum/[0.03] p-6 transition duration-300 hover:border-antique/50 hover:bg-antique/[0.06] focus:outline-none focus:ring-2 focus:ring-antique/60"
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            data-reveal
          >
            <span className="text-sm uppercase tracking-[0.22em] text-antique/80">{link.name}</span>
            <span className="mt-3 block text-lg text-vellum transition group-hover:translate-x-1">{link.handle}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-vellum/10 bg-black px-6 py-10 text-center text-sm text-stone">
      <p className="font-serif text-2xl tracking-[0.22em] text-vellum">SIMILIS</p>
      <p className="mt-4">© {new Date().getFullYear()} Antonio Ángel Martínez Aragonés. Web estática preparada para GitHub Pages.</p>
    </footer>
  );
}

function App() {
  useRevealOnScroll();

  return (
    <main>
      <Hero />
      <SagaSection />
      <Civilizations />
      <WingedMystery />
      <Author />
      <Socials />
      <Footer />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

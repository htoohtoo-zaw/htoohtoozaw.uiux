import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/noto-sans-myanmar/myanmar-400.css";
import "@fontsource/noto-sans-myanmar/myanmar-700.css";
import { About, Contact } from "./Sections";
import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Download,
  Menu,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { site as s } from "./data/site";
import {
  projects,
  type Block,
  type Photo,
  type Project,
} from "./data/projects";
import { motion, MotionConfig } from "framer-motion";
import {
  easeOutExpo,
  HeroParallax,
  Reveal,
  ScrollProgress,
  staggerContainer,
  staggerItem,
  TypingHeadline,
  viewOnce,
} from "./Motion";
import "./style.css";

function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const current = s.nav
        .filter(([id]) => {
          const el = document.getElementById(id);
          return el && el.getBoundingClientRect().top <= 120;
        })
        .at(-1);
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? "contact"
          : (current?.[0] ?? ""),
      );
    };
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = s.nav.map(([id, label]) => (
    <a
      aria-current={active === id ? "location" : undefined}
      key={id}
      href={"/#" + id}
      onClick={() => menu.current?.close()}
    >
      {label}
    </a>
  ));
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="/">
          <i />
          {s.name}
        </a>
        <nav>{links}</nav>
        <a className="btn talk" href="/#contact">
          {s.talk}
          <ArrowUpRight />
        </a>
        <button
          className="mobile"
          aria-label={s.menu}
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
        <dialog ref={menu} aria-label={s.menu}>
          <button aria-label={s.close} onClick={() => menu.current?.close()}>
            <X />
          </button>
          <nav>{links}</nav>
        </dialog>
      </div>
      <ScrollProgress />
    </header>
  );
}

const heroPhoto = {
  src: "/assets/aistudio/hero-professional.webp",
  width: 724,
  height: 1393,
};

function HeroPhoto() {
  const cleanName = s.name.replace(/^\[|\]$/g, "");
  return (
    <HeroParallax className="hero-media">
      <div className="hero-photo">
        <img
          src={heroPhoto.src}
          alt={`${cleanName} — ${s.role}`}
          width={heroPhoto.width}
          height={heroPhoto.height}
          loading="eager"
          decoding="async"
        />
      </div>
    </HeroParallax>
  );
}

function GooglePlayLogo() {
  return (
    <svg
      className="play-store-logo"
      viewBox="0 0 24 24"
      width="32"
      height="32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M3.61 1.814L13.793 12 3.61 22.186a1.45 1.45 0 0 1-.61-1.186V3c0-.465.23-.895.61-1.186z"
      />
      <path
        fill="#34A853"
        d="M17.226 8.567L5.066 1.663a1.43 1.43 0 0 0-1.456.151L13.793 12l3.433-3.433z"
      />
      <path
        fill="#FBBC04"
        d="M17.226 8.567L13.793 12l3.433 3.433 3.88-2.203a1.42 1.42 0 0 0 0-2.46l-3.88-2.203z"
      />
      <path
        fill="#EA4335"
        d="M3.61 22.186L13.793 12l3.433 3.433-12.16 6.904a1.43 1.43 0 0 1-1.456-.151z"
      />
    </svg>
  );
}

function getPlayStoreUrl(project: Project): string | undefined {
  const block = project.blocks.find((b) => b.type === "play-store");
  return block?.type === "play-store" ? block.url : undefined;
}

function PlayStoreBadge({ url, title }: { url: string; title: string }) {
  return (
    <a
      className="cover-store-badge"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} on Google Play`}
      title={`Open ${title} on Google Play`}
    >
      <GooglePlayLogo />
    </a>
  );
}

const images = JSON.parse(
  document.getElementById("images")?.textContent || "{}",
);
function Picture({
  photo,
  eager = false,
  expanded = false,
}: {
  photo: Photo;
  eager?: boolean;
  expanded?: boolean;
}) {
  return (
    <span className={photo.portrait ? "picture portrait" : "picture"}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={images[photo.src]?.width}
        height={images[photo.src]?.height}
        srcSet={photo.srcSet ?? images[photo.src]?.srcSet}
        sizes={
          expanded ? "max(220vw, 1600px)" : "(max-width: 1200px) 100vw, 1200px"
        }
        loading={eager ? "eager" : "lazy"}
      />
      {photo.alt.startsWith("[") && <span aria-hidden="true">{photo.alt}</span>}
    </span>
  );
}

function Home() {
  return (
    <>
      {import.meta.env.DEV && <title>{s.name + " — " + s.role}</title>}
      {import.meta.env.DEV && <meta name="description" content={s.intro} />}
      <section className="hero wrap" id="hero">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.small variants={staggerItem}>
            <b />
            {s.role}
          </motion.small>
          <motion.h1 variants={staggerItem} aria-label={s.headline}>
            <TypingHeadline text={s.headline} />
          </motion.h1>
          <motion.p variants={staggerItem}>{s.intro}</motion.p>
          <motion.div className="row" variants={staggerItem}>
            <a className="btn" href="#projects">
              {s.work}
              <ArrowDown />
            </a>
            {s.cv ? (
              <a
                className="btn outline"
                download="HtooHtooZaw_UIUX_CV.pdf"
                href={s.cv}
              >
                {s.download}
                <Download />
              </a>
            ) : (
              <button className="btn outline" disabled>
                {s.download}
                <Download />
              </button>
            )}
          </motion.div>
        </motion.div>
        <HeroPhoto />
      </section>
      <section id="projects" className="wrap">
        <Reveal>
          <h2>
            <em>01</em>
            {s.selected}
          </h2>
        </Reveal>
        <motion.div
          className="cards"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewOnce}
        >
          {projects
            .filter((p) => p.featured)
            .map((p, i) => {
              const playStoreUrl = getPlayStoreUrl(p);
              const href = "/projects/" + p.slug + "/";
              return (
                <motion.div
                  className="card"
                  key={p.slug}
                  variants={staggerItem}
                >
                  <div className="card-media">
                    <a className="card-link" href={href} aria-label={p.title}>
                      {p.preview ? (
                        <span className="screen-preview">
                          {p.preview.map((photo) => (
                            <Picture key={photo.src} photo={photo} eager={!i} />
                          ))}
                        </span>
                      ) : (
                        <Picture photo={p.cover} eager={!i} />
                      )}
                    </a>
                    {playStoreUrl && (
                      <PlayStoreBadge url={playStoreUrl} title={p.title} />
                    )}
                  </div>
                  <a className="card-body" href={href}>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    <div className="row">
                      {[...p.tags, p.year].filter(Boolean).map((tag) => (
                        <small key={tag}>{tag}</small>
                      ))}
                      <strong>
                        {s.study}
                        <ArrowRight />
                      </strong>
                    </div>
                  </a>
                </motion.div>
              );
            })}
        </motion.div>
      </section>
      <About />
    </>
  );
}

function Gallery({
  photos,
  index,
  close,
}: {
  photos: Photo[];
  index: number;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(index);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  function move(delta: number) {
    setZoom(false);
    setCurrent((i) => (i + delta + photos.length) % photos.length);
  }
  return (
    <dialog
      className="viewer"
      ref={ref}
      aria-modal="true"
      aria-label={s.gallery}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div className="controls">
        <button onClick={() => move(-1)} aria-label={s.previous}>
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {current + 1} / {photos.length}
        </span>
        <button onClick={() => move(1)} aria-label={s.forward}>
          <ArrowRight />
        </button>
        <button
          onClick={() => setZoom(!zoom)}
          aria-label={s.zoom}
          aria-pressed={zoom}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button onClick={() => ref.current?.close()} aria-label={s.close}>
          <X />
        </button>
      </div>
      <div
        key={current}
        className={zoom ? "canvas zoom" : "canvas"}
        onClick={() => setZoom(!zoom)}
      >
        <Picture photo={photos[current]} expanded={zoom} eager />
      </div>
    </dialog>
  );
}

function ProjectBody({ project }: { project: Project }) {
  const [index, setIndex] = useState<number | null>(null);
  const photos = [
    project.cover,
    ...project.blocks.flatMap((b) =>
      b.type === "image" ? [b] : b.type === "image-grid" ? b.images : [],
    ),
  ];
  function figure(photo: Photo) {
    return (
      <figure className={photo.width} key={photos.indexOf(photo)}>
        <button onClick={() => setIndex(photos.indexOf(photo))}>
          <Picture photo={photo} eager={photo === project.cover} />
          <ZoomIn />
        </button>
        {photo.caption && <figcaption>{photo.caption}</figcaption>}
      </figure>
    );
  }
  function render(b: Block) {
    switch (b.type) {
      case "style-guide":
        return (
          <details className="guide">
            <summary>{b.heading}</summary>
            <h3>{b.typeLabel}</h3>
            {b.fonts.map((f) => (
              <div key={f.name} className="specimen">
                <strong>{f.name}</strong>
                <span lang={f.lang} style={{ fontFamily: f.name }}>
                  <strong>{f.sample}</strong> {f.sample}
                </span>
              </div>
            ))}
            <h3>{b.colorLabel}</h3>
            {b.palette.map((row) => (
              <div key={row.name} className="palette">
                <strong>{row.name}</strong>
                <div>
                  {row.colors.map((color) => (
                    <span key={color}>
                      <span style={{ backgroundColor: color }} />
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </details>
        );
      case "text":
        return (
          <>
            {b.heading && <h2>{b.heading}</h2>}
            {b.body && <p>{b.body}</p>}
          </>
        );
      case "image":
        return figure(b);
      case "image-grid":
        return (
          <div
            className="grid"
            style={{ gridTemplateColumns: `repeat(${b.columns},1fr)` }}
          >
            {b.images.map(figure)}
          </div>
        );
      case "list": {
        const List = b.ordered ? "ol" : "ul";
        return (
          <List>
            {b.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      }
      case "quote":
        return (
          <blockquote>
            {b.text}
            {b.author && <cite>{b.author}</cite>}
          </blockquote>
        );
      case "stats":
        return (
          <div className="row stats">
            {b.items.map((item) => (
              <div key={item.label}>
                <em>{item.value}</em>
                {item.label}
              </div>
            ))}
          </div>
        );
      case "video":
        return (
          <video controls preload="metadata" src={b.src} poster={b.poster} />
        );
      case "play-store":
        return (
          <a
            className="play-store-card"
            href={b.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="play-store-icon">
              <GooglePlayLogo />
            </span>
            <span className="play-store-copy">
              <span className="play-store-eyebrow">
                {b.eyebrow ?? "Get it on"}
              </span>
              <span className="play-store-title">
                {b.title ?? "Google Play"}
              </span>
              {b.description && (
                <span className="play-store-desc">{b.description}</span>
              )}
            </span>
            <span className="play-store-cta">
              {b.cta ?? "Open app"}
              <ArrowUpRight />
            </span>
          </a>
        );
    }
  }
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="wrap">
      {import.meta.env.DEV && <title>{project.title + " — " + s.name}</title>}
      {import.meta.env.DEV && (
        <meta name="description" content={project.summary} />
      )}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <a href="/#projects">
          <ArrowLeft />
          {s.back}
        </a>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: easeOutExpo }}
      >
        {(() => {
          const playStoreUrl = getPlayStoreUrl(project);
          return playStoreUrl ? (
            <div className="cover-frame">
              {figure(project.cover)}
              <PlayStoreBadge url={playStoreUrl} title={project.title} />
            </div>
          ) : (
            figure(project.cover)
          );
        })()}
      </motion.div>
      <Reveal>
        <dl>
          {Object.entries(project.meta).map(([key, value]) => {
            const hasValue = Array.isArray(value)
              ? value.length > 0
              : Boolean(value);
            return (
              hasValue && (
                <div key={key}>
                  <dt>{s.meta[key as keyof typeof s.meta]}</dt>
                  <dd>{Array.isArray(value) ? value.join(", ") : value}</dd>
                </div>
              )
            );
          })}
        </dl>
      </Reveal>
      {project.links?.map((l) => (
        <a key={l.url} href={l.url}>
          {l.label}
          <ArrowUpRight />
        </a>
      ))}
      {project.blocks.map((block, i) => (
        <Reveal className="block" key={i}>
          {render(block)}
        </Reveal>
      ))}
      <Reveal>
        <a
          className="next"
          href={
            next === project ? "/#projects" : "/projects/" + next.slug + "/"
          }
        >
          {next === project ? s.back : s.next + " · " + next.title}
          <ArrowRight />
        </a>
      </Reveal>
      {index !== null && (
        <Gallery photos={photos} index={index} close={() => setIndex(null)} />
      )}
    </article>
  );
}
function Missing() {
  return (
    <section className="wrap">
      <title>{s.missing}</title>
      <h1>{s.missing}</h1>
      <a href="/">{s.home}</a>
    </section>
  );
}
function Study() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  return project ? <ProjectBody project={project} /> : <Missing />;
}
function App() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        {s.skip}
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<Study />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Contact />
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

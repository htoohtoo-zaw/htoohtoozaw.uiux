import "@fontsource/poppins/latin-400.css";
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
import "@fontsource-variable/inter/index.css";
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
    </header>
  );
}

// A stack of circular outlines follows a twisted loop.
function Artwork() {
  return (
    <svg className="art" viewBox="-260 -250 520 500" aria-hidden="true">
      <circle cx="105" cy="-97" r="112" fill="var(--red)" />
      <g
        transform="rotate(-35)"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="none"
      >
        {Array.from({ length: 112 }, (_, i) => {
          const t = (i * Math.PI) / 56;
          return (
            <ellipse
              key={i}
              rx={96 + 24 * Math.sin(2 * t)}
              ry={36 + 18 * Math.cos(2 * t)}
              transform={`translate(${148 * Math.cos(t)} ${108 * Math.sin(t)}) rotate(${(t * 180) / Math.PI + 32 * Math.sin(2 * t)})`}
            />
          );
        })}
      </g>
    </svg>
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
        <div>
          <small>
            <b />
            {s.role}
          </small>
          <h1>{s.headline}</h1>
          <p>{s.intro}</p>
          <div className="row">
            <a className="btn" href="#projects">
              {s.work}
              <ArrowDown />
            </a>
            {s.cv ? (
              <a className="btn outline" download href={s.cv}>
                {s.download}
                <Download />
              </a>
            ) : (
              <button className="btn outline" disabled>
                {s.download}
                <Download />
              </button>
            )}
          </div>
        </div>
        <Artwork />
      </section>
      <section id="projects" className="wrap">
        <h2>
          <em>01</em>
          {s.selected}
        </h2>
        <div className="cards">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <a
                className="card"
                key={p.slug}
                href={"/projects/" + p.slug + "/"}
              >
                {p.previewSides ? (
                  <span className="screen-preview">
                    {[p.previewSides[0], p.cover, p.previewSides[1]].map(
                      (photo) => (
                        <Picture key={photo.src} photo={photo} eager={!i} />
                      ),
                    )}
                  </span>
                ) : (
                  <Picture photo={p.cover} eager={!i} />
                )}
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <div className="row">
                  {[...p.tags, p.year].map((tag) => (
                    <small key={tag}>{tag}</small>
                  ))}
                  <strong>
                    {s.study}
                    <ArrowRight />
                  </strong>
                </div>
              </a>
            ))}
        </div>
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
    }
  }
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="wrap">
      {import.meta.env.DEV && <title>{project.title + " — " + s.name}</title>}
      {import.meta.env.DEV && (
        <meta name="description" content={project.summary} />
      )}
      <a href="/#projects">
        <ArrowLeft />
        {s.back}
      </a>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      {figure(project.cover)}
      <dl>
        {Object.entries(project.meta).map(
          ([key, value]) =>
            value && (
              <div key={key}>
                <dt>{s.meta[key as keyof typeof s.meta]}</dt>
                <dd>{Array.isArray(value) ? value.join(", ") : value}</dd>
              </div>
            ),
        )}
      </dl>
      {project.links?.map((l) => (
        <a key={l.url} href={l.url}>
          {l.label}
          <ArrowUpRight />
        </a>
      ))}
      {project.blocks.map((block, i) => (
        <div className="block" key={i}>
          {render(block)}
        </div>
      ))}
      <a
        className="next"
        href={next === project ? "/#projects" : "/projects/" + next.slug + "/"}
      >
        {next === project ? s.back : s.next + " · " + next.title}
        <ArrowRight />
      </a>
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
    <>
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
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

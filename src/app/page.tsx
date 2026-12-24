import BuiltList from "@/components/BuiltList";
import styles from "./page.module.css";

const GITHUB = "https://github.com/sithija-jayasinghe";
const LINKEDIN = "https://www.linkedin.com/in/sithija-harshana-jayasinghe-552822340";
const EMAIL = "harshanajayasinghe113@gmail.com";

const history = [
  { when: "2026 to now", what: "Junior Developer", where: "Acumen Intelligence" },
  { when: "2025 to 2026", what: "Team Lead, BuildFlow", where: "iCET developer programme" },
  { when: "2025 to 2026", what: "Trainee Consultant", where: "iCET with the Department of Motor Traffic" },
  { when: "2024 to 2025", what: "Junior Lecturer in programming and databases", where: "Earth University College" },
  { when: "2022 to 2026", what: "Bachelor of Information Technology", where: "University of Colombo School of Computing" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <a className="skip" href="#built">Skip to what I’ve built</a>
      <header className={styles.top}>
        <div>
          <h1>Sithija Jayasinghe</h1>
          <p>I’m a full-stack developer at Acumen Intelligence in Colombo, and I’ve led a team of ten. This is what I’ve built. Pick a line to read more.</p>
        </div>
        <nav aria-label="Main">
          <a href="#background">Background</a>
          <a href="/resume.pdf">CV</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div id="built">
          <BuiltList />
        </div>

        <section id="background" className={styles.background} aria-labelledby="background-title">
          <h2 id="background-title">Where I’ve worked and studied</h2>
          <ul>
            {history.map((item) => (
              <li key={item.what}>
                <span>{item.when}</span>
                <p><b>{item.what}</b>{item.where}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className={styles.contact}>
        <h2>Write to me</h2>
        <a className={styles.email} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <ul>
          <li><a href={LINKEDIN}>LinkedIn</a></li>
          <li><a href={GITHUB}>GitHub</a></li>
          <li><a href="/resume.pdf">CV (PDF)</a></li>
        </ul>
      </footer>
    </div>
  );
}

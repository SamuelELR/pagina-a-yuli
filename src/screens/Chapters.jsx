import { useState } from "react";
import { CONFIG } from "../config";
import { FloatingHearts, GoldDust, Petals, RosesDecor, Stars } from "../components/Effects";
import { BeatingHeart, GiftBox, Moon, MusicControl, PrimaryButton, ProgressBar } from "../components/UI";
import { Typewriter, VerseReveal } from "../components/Typewriter";

const TOTAL_CHAPTERS = 4;

export function ChapterOne({ onNext, step }) {
  const [ready, setReady] = useState(false);
  const text = `Yulianni, hoy quiero que sepas que mereces todas las cosas bonitas que la vida pueda ofrecerte.

Que este nuevo año de vida llegue cargado de sonrisas, oportunidades, sueños cumplidos y momentos que hagan latir tu corazón de felicidad.

Ojalá nunca pierdas esa esencia que te hace diferente, que siempre encuentres motivos para sonreír y que la vida te sorprenda con cosas maravillosas.

Hoy quiero regalarte algo diferente: unas palabras, unos sentimientos y un pequeño pedacito de lo que llevo en mi corazón.`;

  return (
    <section className="screen chapter chapter-a">
      <Stars />
      <FloatingHearts count={10} />
      <RosesDecor />
      <MusicControl />
      <ProgressBar step={step} total={TOTAL_CHAPTERS} />
      <article className="glass chapter-card">
        <p className="kicker">Capítulo 1 · Para ti, {CONFIG.herName}</p>
        <h2 className="chapter-title">Hoy el mundo celebra tu existencia</h2>
        <Typewriter className="prose" text={text} speed={16} onDone={() => setReady(true)} />
        <PrimaryButton onClick={onNext} className={ready ? "appear" : "wait-in"}>
          Siguiente ❤️
        </PrimaryButton>
      </article>
    </section>
  );
}

export function ChapterTwo({ onNext, step }) {
  const [ready, setReady] = useState(false);
  const verses = [
    "Un día como hoy nació una flor,",
    "que vino a este mundo a repartir su color.",
    "El cielo encendió su estrella más bella,",
    "y la vida nos regaló a Yulianni con ella.",
    "",
    "Hoy las velas brillan para ti,",
    "y mil deseos quiero verte cumplir.",
    "Que nunca se apague tu felicidad,",
    "ni te falten motivos para soñar.",
    "",
    "Que cada año te encuentre sonriendo,",
    "que sigas tus sueños y los vayas cumpliendo.",
    "Y aunque hoy los regalos sean para ti,",
    "quiero que sepas lo feliz que me hace verte sonreír.",
  ];

  return (
    <section className="screen chapter chapter-b">
      <Stars extra={30} />
      <GoldDust />
      <Petals count={16} />
      <MusicControl />
      <ProgressBar step={step} total={TOTAL_CHAPTERS} />
      <article className="glass chapter-card poem-card">
        <p className="kicker">Capítulo 2 · Primer poema</p>
        <h2 className="chapter-title">El día en que nació una estrella ✨</h2>
        <VerseReveal verses={verses} className="poem" delay={620} onDone={() => setReady(true)} />
        <PrimaryButton onClick={onNext} className={ready ? "appear" : "wait-in"}>
          Siguiente ❤️
        </PrimaryButton>
      </article>
    </section>
  );
}

export function ChapterThree({ onNext, step }) {
  const [ready, setReady] = useState(false);
  const verses = [
    "Si pudiera pedirle un deseo al cielo,",
    "te regalaría felicidad sin límite ni miedo.",
    "Te regalaría mil amaneceres de alegría,",
    "y motivos para sonreír todos los días.",
    "",
    "Te regalaría rosas que nunca se marchiten,",
    "y sueños tan grandes que jamás se limiten.",
    "Un abrazo sincero para cada tristeza,",
    "y días llenos de amor y de belleza.",
    "",
    "Pero si hay un regalo que quisiera entregarte,",
    "sería mi tiempo y mis ganas de cuidarte.",
    "Porque no hay presente, por más especial que sea,",
    "que supere la dicha de verte feliz, Yulianni, donde sea.",
  ];

  return (
    <section className="screen chapter chapter-c">
      <FloatingHearts count={18} />
      <RosesDecor />
      <Petals />
      <MusicControl />
      <ProgressBar step={step} total={TOTAL_CHAPTERS} />
      <div className="gift-stage">
        <GiftBox open={ready} />
      </div>
      <article className="glass chapter-card poem-card">
        <p className="kicker">Capítulo 3 · Segundo poema</p>
        <h2 className="chapter-title">Mi regalo sería verte feliz 🎁</h2>
        <VerseReveal verses={verses} className="poem" delay={620} onDone={() => setReady(true)} />
        <PrimaryButton onClick={onNext} className={ready ? "appear" : "wait-in"}>
          Siguiente ❤️
        </PrimaryButton>
      </article>
    </section>
  );
}

export function ChapterFour({ onNext, step }) {
  const [ready, setReady] = useState(false);
  const verses = [
    "Que hoy la vida te regale alegría,",
    "y que la felicidad te acompañe cada día.",
    "Que nunca te falten razones para soñar,",
    "ni personas que te sepan valorar.",
    "",
    "Que cada cumpleaños sea una nueva aventura,",
    "que encuentres en tu camino esperanza y dulzura.",
    "Que todos tus sueños se puedan cumplir,",
    "y que nunca te canses de sonreír.",
    "",
    "Y si me permites estar en tu camino,",
    "quisiera ser parte de algún destino.",
    "Regalarte momentos, cariño y emoción,",
    "y demostrarte lo que guarda mi corazón.",
    "",
    "Feliz cumpleaños, preciosa Yulianni,",
    "que la vida te abrace con todo su cariño.",
    "Y si algún deseo pudiera pedir para mí,",
    "sería seguir encontrando motivos para verte feliz.",
  ];

  return (
    <section className="screen chapter chapter-d">
      <Stars extra={40} />
      <Moon />
      <RosesDecor />
      {ready && <FloatingHearts count={24} />}
      <MusicControl />
      <ProgressBar step={step} total={TOTAL_CHAPTERS} />
      <article className="glass chapter-card poem-card night-card">
        <p className="kicker">Capítulo 4 · Tercer poema</p>
        <h2 className="chapter-title">Mi deseo para ti, hoy y siempre ❤️</h2>
        <VerseReveal verses={verses} className="poem" delay={580} onDone={() => setReady(true)} />
        {ready && <BeatingHeart />}
        <PrimaryButton onClick={onNext} className={ready ? "appear" : "wait-in"}>
          Siguiente ❤️
        </PrimaryButton>
      </article>
    </section>
  );
}

import { CONFIG } from "../config";
import { Balloons, ConfettiCanvas, FloatingHearts, Petals, RosesDecor, Stars } from "../components/Effects";
import { Cake, MusicControl, PrimaryButton } from "../components/UI";

export function Welcome({ onNext }) {
  return (
    <section className="screen welcome-screen">
      <Stars />
      <FloatingHearts count={14} />
      <Balloons />
      <Petals count={12} />
      <RosesDecor />
      <ConfettiCanvas active />
      <MusicControl />
      <div className="welcome-inner">
        <Cake />
        <h1 className="hero-title">¡FELIZ CUMPLEAÑOS, {CONFIG.herName.toUpperCase()}! 🎂❤️</h1>
        <div className="glass letter-panel welcome-text">
          <p>
            Hoy no es un día cualquiera. Hoy celebramos la llegada al mundo de una persona que tiene algo
            especial, alguien cuya existencia merece ser celebrada de una manera tan bonita como ella.
          </p>
          <p>
            Y aunque este pequeño detalle no se compara con todo lo bonito que mereces, quiero regalarte unas
            palabras que salgan directamente de mi corazón.
          </p>
          <p>
            Porque hoy es tu día, {CONFIG.herName}, y quiero que sonrías desde el primer momento en que abras
            esta sorpresa.
          </p>
        </div>
        <PrimaryButton onClick={onNext}>Hay algo que quiero dedicarte... ❤️</PrimaryButton>
      </div>
    </section>
  );
}

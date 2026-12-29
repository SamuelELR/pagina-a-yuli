import { useState } from "react";
import { CONFIG } from "../config";
import { FloatingHearts, GoldDust, Petals, Stars } from "../components/Effects";
import { Envelope, MusicControl, PrimaryButton } from "../components/UI";

const LETTER = `Yulianni:

Espero que hayas disfrutado cada palabra, porque detrás de esta pequeña sorpresa hay alguien que quiso tomarse el tiempo de preparar algo especial para ti.

No quería que tu cumpleaños fuera un día más. Quería encontrar una manera diferente de recordarte lo maravillosa que eres y lo bonito que es poder coincidir contigo.

No sé qué nos tenga preparado la vida, pero sí sé que me gustaría compartir muchos momentos contigo, conocerte cada día un poquito más, acompañarte en tus sueños y estar presente tanto en tus días felices como en aquellos en los que necesites una mano.

No quiero ofrecerte palabras vacías ni promesas imposibles. Quiero ofrecerte sinceridad, respeto, cariño, atención y la intención de hacer las cosas bien.

Y ahora que te he dedicado estas palabras, quiero preguntarte algo que es todavía más especial...`;

export function Letter({ onNext }) {
  const [open, setOpen] = useState(false);
  const [showPaper, setShowPaper] = useState(false);

  const openLetter = () => {
    if (open) return;
    setOpen(true);
    setTimeout(() => setShowPaper(true), 850);
  };

  return (
    <section className="screen letter-screen">
      <Stars />
      <GoldDust />
      <Petals count={10} />
      <FloatingHearts count={8} />
      <MusicControl />
      <div className="letter-stage">
        <p className="kicker gold">Una última carta para ti... ❤️</p>
        {!showPaper && <Envelope name={CONFIG.herName} open={open} onOpen={openLetter} />}
        {showPaper && (
          <article className="paper appear-paper">
            <p className="paper-wax">❤</p>
            {LETTER.split("\n\n").map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="sign">— {CONFIG.hisName}</p>
            <PrimaryButton onClick={onNext}>Descubre mi última pregunta ❤️</PrimaryButton>
          </article>
        )}
      </div>
    </section>
  );
}

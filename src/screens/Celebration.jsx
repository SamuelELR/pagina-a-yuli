import { CONFIG } from "../config";
import {
  Balloons,
  ConfettiCanvas,
  FireworksCanvas,
  FloatingHearts,
  Petals,
  RosesDecor,
  Stars,
} from "../components/Effects";
import { BeatingHeart, MusicControl, RestartButton } from "../components/UI";

export function Celebration({ onRestart }) {
  return (
    <section className="screen celebration-screen">
      <Stars extra={24} />
      <FireworksCanvas active />
      <ConfettiCanvas active />
      <FloatingHearts count={28} />
      <Balloons count={9} />
      <Petals count={20} />
      <RosesDecor />
      <MusicControl />
      <div className="cele-inner">
        <BeatingHeart giant />
        <h1 className="cele-title">¡¡¡SIIIIIIII, {CONFIG.herName.toUpperCase()}!!! ❤️🥹</h1>
        <h2 className="cele-sub">¡FELICIDADES! HOY COMIENZA UNA NUEVA HISTORIA PARA LOS DOS.</h2>
        <article className="glass cele-letter">
          <p>
            {CONFIG.herName}, hoy no solamente celebramos tu cumpleaños, también tenemos la oportunidad de
            comenzar una etapa bonita juntos.
          </p>
          <p>
            Quiero que sepas que desde hoy tienes a tu lado a una persona que te quiere, que te valora y que
            desea verte feliz.
          </p>
          <p>
            Una persona que quiere cuidarte, respetarte, escucharte, apoyarte en tus sueños y acompañarte en
            cada paso que decidas dar.
          </p>
          <p>
            No voy a prometerte una historia perfecta, porque sé que la vida tiene sus momentos buenos y
            difíciles. Pero sí quiero prometerte que cuidaré lo que estamos construyendo, que nunca dejaré de
            valorar tu presencia y que siempre intentaré darte razones para sentirte querida.
          </p>
          <p>
            Quiero ser alguien con quien puedas reír, confiar, compartir tus alegrías y encontrar
            tranquilidad.
          </p>
          <p>Gracias por darme esta oportunidad.</p>
          <p>Y hoy, en el día de tu cumpleaños, quiero que recuerdes algo:</p>
          <p>
            Entre tantos regalos que podrías recibir, espero que este sea uno de esos detalles que te hagan
            sonreír cada vez que lo recuerdes.
          </p>
          <p className="highlight-line">¡Feliz cumpleaños, mi niña!</p>
          <p className="sign">
            Con muchísimo cariño,
            <br />
            {CONFIG.hisName.toUpperCase()} ❤️
          </p>
        </article>
        <p className="final-quote">
          Un cumpleaños, una pregunta y el comienzo de una historia que espero que sea maravillosa. ❤️
        </p>
        <RestartButton onRestart={onRestart} />
      </div>
    </section>
  );
}

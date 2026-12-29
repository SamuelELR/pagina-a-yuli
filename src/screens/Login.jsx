import { useState } from "react";
import { CONFIG } from "../config";
import { FloatingHearts, Stars } from "../components/Effects";
import { Lock, PrimaryButton } from "../components/UI";

export function Login({ onUnlock }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const ok = value.trim().toLowerCase() === CONFIG.password.toLowerCase();
    if (!ok) {
      setError("Esa no es la clave, mi niña... inténtalo otra vez 💌");
      return;
    }
    setError("");
    setUnlocked(true);
    setTimeout(onUnlock, 1100);
  };

  return (
    <section className="screen login-screen">
      <div className="login-bg" />
      <Stars extra={12} />
      <FloatingHearts count={20} />
      <div className={`glass login-card ${unlocked ? "unlocking" : ""}`}>
        <Lock unlocked={unlocked} />
        <p className="kicker">Un secreto para ti</p>
        <h1 className="login-title">
          {CONFIG.herName}, tengo una sorpresa preparada especialmente para ti. ❤️
        </h1>
        <p className="login-sub">
          Pero antes de entrar, necesito que descubras la clave de este pequeño secreto...
        </p>
        <form onSubmit={submit} className="login-form">
          <label className="sr-only" htmlFor="clave">
            Contraseña
          </label>
          <input
            id="clave"
            type="password"
            autoComplete="off"
            placeholder="Escribe la clave..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={unlocked}
          />
          {error && <p className="error">{error}</p>}
          <PrimaryButton type="submit" disabled={unlocked}>
            Descubrir mi sorpresa ❤️
          </PrimaryButton>
        </form>
      </div>
    </section>
  );
}

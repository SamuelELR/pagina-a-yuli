import { useState } from "react";
import { Login } from "./screens/Login";
import { Welcome } from "./screens/Welcome";
import { ChapterOne, ChapterTwo, ChapterThree, ChapterFour } from "./screens/Chapters";
import { Letter } from "./screens/Letter";
import { Proposal } from "./screens/Proposal";
import { Celebration } from "./screens/Celebration";

const SCREENS = [
  "login",
  "welcome",
  "c1",
  "c2",
  "c3",
  "c4",
  "letter",
  "proposal",
  "yes",
];

export default function App() {
  const [index, setIndex] = useState(0);
  const screen = SCREENS[index];
  const next = () => setIndex((i) => Math.min(i + 1, SCREENS.length - 1));
  const restart = () => setIndex(0);

  return (
    <main className="app" data-screen={screen}>
      <div key={screen} className="scene">
        {screen === "login" && <Login onUnlock={next} />}
        {screen === "welcome" && <Welcome onNext={next} />}
        {screen === "c1" && <ChapterOne onNext={next} step={1} />}
        {screen === "c2" && <ChapterTwo onNext={next} step={2} />}
        {screen === "c3" && <ChapterThree onNext={next} step={3} />}
        {screen === "c4" && <ChapterFour onNext={next} step={4} />}
        {screen === "letter" && <Letter onNext={next} />}
        {screen === "proposal" && <Proposal onYes={next} />}
        {screen === "yes" && <Celebration onRestart={restart} />}
      </div>
    </main>
  );
}

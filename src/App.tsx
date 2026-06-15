import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LevelSelect from "@/pages/LevelSelect";
import GameCanvas from "@/pages/GameCanvas";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LevelSelect />} />
        <Route path="/level/:id" element={<GameCanvas />} />
      </Routes>
    </Router>
  );
}

import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hem from "./pages/Hem";
import Skapa from "./pages/Skapa";
import Saga from "./pages/Saga";
import MinaSagor from "./pages/MinaSagor";
import NotFound from "./pages/NotFound";

// Rösten är inläst med OmniVoice (k2-fsa, CC BY-NC) på autoversio.ai.
// Kort rad i sidfoten; de fullständiga licensvillkoren ligger i hopfälld rad.
const ROST_ATTRIBUTION = "Röst: OmniVoice (k2-fsa, CC BY-NC) · lokal och privat AI på autoversio.ai";
const ROST_LICENS =
  "Voice: OmniVoice (k2-fsa, CC BY-NC). Built with Higgs Materials licensed from Boson AI USA, Inc., " +
  "Copyright Boson AI USA, Inc., All Rights Reserved and Meta Llama 3 licensed under the Meta Llama 3 " +
  "Community License, Copyright Meta Platforms, Inc., All Rights Reserved. " +
  "Transkribering: Whisper, kört lokalt och privat på autoversio.ai.";

const App = () => (
  <TooltipProvider>
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hem />} />
        <Route path="/skapa" element={<Skapa />} />
        <Route path="/saga/:id" element={<Saga />} />
        <Route path="/mina-sagor" element={<MinaSagor />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <div className="rost-attribution mx-auto w-full max-w-4xl px-4 pb-6 pt-2 text-[10px] leading-snug text-muted-foreground/60">
        <p className="m-0">{ROST_ATTRIBUTION}</p>
        <details className="mt-0.5">
          <summary className="cursor-pointer">Licenser</summary>
          <p className="m-0">{ROST_LICENS}</p>
        </details>
      </div>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
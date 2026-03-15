import MakeThisWebsiteReal from "../imports/MakeThisWebsiteReal";
import LogoHero from "./components/LogoHero";

export default function App() {
  return (
    <div className="size-full overflow-y-auto relative bg-white">
      <LogoHero />
      <div className="relative z-20">
        <MakeThisWebsiteReal />
      </div>
    </div>
  );
}
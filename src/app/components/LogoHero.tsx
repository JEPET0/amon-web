
import imgLogoAmonFondoNegroPuntoAzul1 from "@/assets/e93e1324338502942ef425b5c7be6c5c1a8818c7.png";

export default function LogoHero() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundImage: `url(${imgLogoAmonFondoNegroPuntoAzul1})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#1D1D1B",
      }}
    />
  );
}
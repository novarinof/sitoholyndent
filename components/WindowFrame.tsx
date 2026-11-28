import Scaled from "./screens/Scaled";
import { SCREENS, type ScreenId } from "./screens/Screens";

/** Schermata del gestionale (ridisegnata) dentro una finestra con i tre pallini, più leggera del portatile. */
export default function WindowFrame({
  screen,
  alt,
  className = "",
}: {
  screen: ScreenId;
  alt: string;
  className?: string;
}) {
  const Screen = SCREENS[screen];
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-30px_rgba(78,64,211,0.35)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-soft px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Scaled label={alt}>
            <Screen />
          </Scaled>
    </div>
  );
}

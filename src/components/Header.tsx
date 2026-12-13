import type { PageType } from "../types/Deviation";

type Props = {
  page: PageType;
};

export default function Header({ page }: Props) {
  const titles: Record<PageType, string> = {
    dashboard: "Dashboard",
    register: "Registrer avvik",
    overview: "Avviksoversikt",
    detail: "Avviksdetaljer",
  };

  return (
    <header className="topbar">
      <div>
        <span className="crumb">AvvikSmart / </span>
        <strong>{titles[page]}</strong>
      </div>

      <span className="demo-indicator">
        <i />
        Demo-system
      </span>
    </header>
  );
}

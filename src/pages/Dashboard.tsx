import type { Deviation, PageType } from "../types/Deviation";
import { Stat, Empty, Status, Severity } from "../components/UI";

type Props = {
  items: Deviation[];
  navigate: (page: PageType) => void;
  openDetail: (id: number) => void;
};

export default function Dashboard({ items, navigate, openDetail }: Props) {
  const active = items.filter((x) => x.status !== "Lukket").length;
  const ongoing = items.filter((x) => x.status === "Pågår").length;
  const closed = items.filter((x) => x.status === "Lukket").length;
  const newCount = items.filter((x) => x.status === "Ny").length;

  const latest = [...items]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERSIKT</p>
          <h1>Dashboard</h1>
          <p className="subheading">
            Velkommen til AvvikSmart. Her får du oversikt over avvik.
          </p>
        </div>
        <button className="button primary" onClick={() => navigate("register")}>
          ＋ Registrer nytt avvik
        </button>
      </div>

      <div className="stats-grid">
        <Stat
          label="Totalt antall avvik"
          value={items.length}
          note="Alle registrerte avvik"
        />
        <Stat label="Aktive avvik" value={active} note="Krever oppfølging" />
        <Stat label="Under behandling" value={ongoing} note="Avvik som pågår" />
        <Stat label="Ferdigbehandlet" value={closed} note="Lukkede avvik" />
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Siste registrerte avvik</h2>
            <p>De nyeste hendelsene i systemet</p>
          </div>
          <button className="text-button" onClick={() => navigate("overview")}>
            Se alle avvik →
          </button>
        </div>

        {!items.length ? (
          <Empty
            title="Ingen avvik registrert ennå"
            text="Start med å registrere ditt første avvik."
            action="Registrer avvik"
            onClick={() => navigate("register")}
          />
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Avvik</th>
                  <th>Kategori</th>
                  <th>Dato</th>
                  <th>Alvorlighet</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {latest.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <button
                        className="table-title"
                        onClick={() => openDetail(item.id)}>
                        {item.title}
                      </button>
                    </td>
                    <td>{item.category}</td>
                    <td>{item.date}</td>
                    <td>
                      <Severity value={item.severity} />
                    </td>
                    <td>
                      <Status value={item.status} />
                    </td>
                    <td>
                      <button
                        className="row-link"
                        onClick={() => openDetail(item.id)}>
                        Åpne →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="dashboard-footnote">
        <span>{newCount} nye avvik</span>
        <span>{active} aktive totalt</span>
        <span>{closed} lukkede</span>
      </div>
    </>
  );
}

import { useMemo, useState } from "react";
import type { Deviation, PageType, StatusType } from "../types/Deviation";
import { CATEGORIES } from "../types/Deviation";
import { Empty, Severity, Status } from "../components/UI";

type Props = {
  items: Deviation[];
  navigate: (page: PageType) => void;
  openDetail: (id: number) => void;
  changeStatus: (id: number, status: StatusType) => void;
};

export default function DeviationOverview({
  items,
  navigate,
  openDetail,
  changeStatus,
}: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Alle");
  const [categoryFilter, setCategoryFilter] = useState("Alle");
  const [severityFilter, setSeverityFilter] = useState("Alle");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("nb-NO");

    return items
      .filter((item) => statusFilter === "Alle" || item.status === statusFilter)
      .filter(
        (item) => categoryFilter === "Alle" || item.category === categoryFilter,
      )
      .filter(
        (item) => severityFilter === "Alle" || item.severity === severityFilter,
      )
      .filter(
        (item) =>
          !query ||
          item.title.toLocaleLowerCase("nb-NO").includes(query) ||
          item.description.toLocaleLowerCase("nb-NO").includes(query),
      )
      .sort((a, b) =>
        sort === "oldest"
          ? a.createdAt - b.createdAt
          : b.createdAt - a.createdAt,
      );
  }, [items, search, statusFilter, categoryFilter, severityFilter, sort]);

  function resetFilters() {
    setSearch("");
    setStatusFilter("Alle");
    setCategoryFilter("Alle");
    setSeverityFilter("Alle");
    setSort("newest");
  }

  const tabs = ["Alle", "Ny", "Pågår", "Lukket"];

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">SAKSBEHANDLING</p>
          <h1>Avviksoversikt</h1>
          <p className="subheading">
            Søk, filtrer og følg opp registrerte avvik.
          </p>
        </div>
        <button className="button primary" onClick={() => navigate("register")}>
          ＋ Nytt avvik
        </button>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>
              Alle avvik <span className="count-pill">{filtered.length}</span>
            </h2>
            <p>{items.length} registrerte totalt</p>
          </div>
        </div>

        <div className="filters">
          <label className="search-field">
            <span>⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Søk etter avvik..."
            />
          </label>

          <label className="filter-field">
            <span>Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}>
              {tabs.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Kategori</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}>
              <option>Alle</option>
              {CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Alvorlighet</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}>
              {["Alle", "Lav", "Middels", "Høy"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Sorter</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Nyeste først</option>
              <option value="oldest">Eldste først</option>
            </select>
          </label>
        </div>

        <div className="status-tabs">
          {tabs.map((tab) => {
            const count =
              tab === "Alle"
                ? items.length
                : items.filter((item) => item.status === tab).length;

            return (
              <button
                key={tab}
                className={
                  statusFilter === tab ? "status-tab active" : "status-tab"
                }
                onClick={() => setStatusFilter(tab)}>
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {!filtered.length ? (
          <Empty
            title="Ingen avvik funnet"
            text="Prøv å endre søket eller filtrene."
            action="Nullstill filtre"
            onClick={resetFilters}
          />
        ) : (
          <div className="deviation-list">
            {filtered.map((item) => (
              <article className="deviation-card" key={item.id}>
                {item.image ? (
                  <img
                    className="deviation-thumb"
                    src={item.image}
                    alt={item.title}
                  />
                ) : (
                  <div className="deviation-thumb no-image">Ingen bilde</div>
                )}

                <div className="deviation-card-body">
                  <div className="card-title-line">
                    <button
                      className="card-title"
                      onClick={() => openDetail(item.id)}>
                      {item.title}
                    </button>
                    <Status value={item.status} />
                  </div>

                  <p>{item.description}</p>

                  <div className="card-meta">
                    <span>{item.category}</span>
                    <Severity value={item.severity} />
                    <span>Registrert: {item.date}</span>
                    <span>{item.comments.length} kommentarer</span>
                  </div>

                  <div className="card-bottom">
                    <label className="inline-status">
                      Endre status
                      <select
                        value={item.status}
                        onChange={(e) =>
                          changeStatus(item.id, e.target.value as StatusType)
                        }>
                        <option>Ny</option>
                        <option>Pågår</option>
                        <option>Lukket</option>
                      </select>
                    </label>

                    <button
                      className="row-link"
                      onClick={() => openDetail(item.id)}>
                      Se detaljer →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

import { useState } from "react";
import type { Deviation, StatusType, SeverityType } from "../types/Deviation";
import { CATEGORIES } from "../types/Deviation";
import { Severity, Status, Empty } from "../components/UI";

type Props = {
  deviation: Deviation | null;
  navigateBack: () => void;
  changeStatus: (id: number, status: StatusType) => void;
  updateDeviation: (deviation: Deviation) => void;
  deleteDeviation: (id: number) => void;
  addComment: (id: number, text: string) => void;
};

export default function DeviationDetails({
  deviation,
  navigateBack,
  changeStatus,
  updateDeviation,
  deleteDeviation,
  addComment,
}: Props) {
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editSeverity, setEditSeverity] = useState<SeverityType>("Middels");

  if (!deviation) {
    return (
      <Empty
        title="Avviket finnes ikke"
        text="Det kan ha blitt slettet."
        action="Til oversikten"
        onClick={navigateBack}
      />
    );
  }

  // Sikrer at TypeScript vet at avviket finnes.
  const currentDeviation: Deviation = deviation;

  function startEditing() {
    setEditTitle(currentDeviation.title);
    setEditDescription(currentDeviation.description);
    setEditCategory(currentDeviation.category);
    setEditSeverity(currentDeviation.severity);
    setEditing(true);
  }

  function saveChanges() {
    if (!editTitle.trim() || !editDescription.trim()) {
      alert("Fyll ut både tittel og beskrivelse.");
      return;
    }

    updateDeviation({
      ...currentDeviation,
      title: editTitle.trim(),
      description: editDescription.trim(),
      category: editCategory,
      severity: editSeverity,
    });

    setEditing(false);
  }

  function submitComment() {
    if (!comment.trim()) return;

    addComment(currentDeviation.id, comment.trim());
    setComment("");
  }

  return (
    <>
      <button className="back-link" onClick={navigateBack}>
        ← Tilbake til avviksoversikten
      </button>

      <div className="page-heading detail-heading">
        <div>
          <p className="eyebrow">
            AVVIK #{String(currentDeviation.id).slice(-6)}
          </p>
          <h1>{currentDeviation.title}</h1>
          <p className="subheading">Registrert {currentDeviation.date}</p>
        </div>

        <div>
          <Status value={currentDeviation.status} />
          {!editing && (
            <button className="button primary" onClick={startEditing}>
              Rediger avvik
            </button>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <section className="panel detail-main">
          {editing ? (
            <>
              <h2>Rediger avvik</h2>

              <label className="field">
                <span>Tittel</span>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Beskrivelse</span>
                <textarea
                  rows={5}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Kategori</span>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Alvorlighetsgrad</span>
                <select
                  value={editSeverity}
                  onChange={(e) =>
                    setEditSeverity(e.target.value as SeverityType)
                  }>
                  <option value="Lav">Lav</option>
                  <option value="Middels">Middels</option>
                  <option value="Høy">Høy</option>
                </select>
              </label>

              <div className="comment-actions">
                <button className="button primary" onClick={saveChanges}>
                  Lagre endringer
                </button>

                <button className="button" onClick={() => setEditing(false)}>
                  Avbryt
                </button>
              </div>
            </>
          ) : (
            <>
              {currentDeviation.image ? (
                <img
                  className="detail-image"
                  src={currentDeviation.image}
                  alt={currentDeviation.title}
                />
              ) : (
                <div className="detail-no-image">Ingen bilde vedlagt</div>
              )}

              <h2>Beskrivelse</h2>
              <p className="detail-description">
                {currentDeviation.description}
              </p>

              <div className="detail-facts">
                <div>
                  <span>Kategori</span>
                  <strong>{currentDeviation.category}</strong>
                </div>

                <div>
                  <span>Alvorlighetsgrad</span>
                  <Severity value={currentDeviation.severity} />
                </div>

                <div>
                  <span>Registrert</span>
                  <strong>{currentDeviation.date}</strong>
                </div>
              </div>
            </>
          )}
        </section>

        <aside className="panel detail-side">
          <h2>Oppfølging</h2>

          <label className="field">
            <span>Status</span>
            <select
              value={currentDeviation.status}
              onChange={(e) =>
                changeStatus(currentDeviation.id, e.target.value as StatusType)
              }>
              <option value="Ny">Ny</option>
              <option value="Pågår">Pågår</option>
              <option value="Lukket">Lukket</option>
            </select>
          </label>

          <p className="helper-text">
            Lukkede avvik kan åpnes igjen ved å endre status til «Ny» eller
            «Pågår».
          </p>

          <button
            className="button danger-outline"
            onClick={() => deleteDeviation(currentDeviation.id)}>
            Slett avvik
          </button>
        </aside>
      </div>

      <section className="panel comments-panel">
        <div className="panel-heading">
          <div>
            <h2>Kommentarer og oppdateringer</h2>
            <p>{currentDeviation.comments.length} kommentarer</p>
          </div>
        </div>

        {!currentDeviation.comments.length ? (
          <p className="empty-comments">
            Ingen kommentarer ennå. Legg til en oppdatering nedenfor.
          </p>
        ) : (
          <div className="comment-list">
            {currentDeviation.comments.map((item) => (
              <div className="comment-item" key={item.id}>
                <p>{item.text}</p>
                <span>{item.date}</span>
              </div>
            ))}
          </div>
        )}

        <label className="field">
          <span>Ny kommentar</span>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Skriv en kommentar eller oppdatering..."
          />
        </label>

        <div className="comment-actions">
          <button className="button primary" onClick={submitComment}>
            Legg til kommentar
          </button>
        </div>
      </section>
    </>
  );
}

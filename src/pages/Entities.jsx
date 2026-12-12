export default function Entities({ onBack }) {
  return (
    <div className="page-content">
      <button className="text-button" onClick={onBack}>
        &larr; Back to welcome
      </button>
      <p className="eyebrow">TREASURER PORTAL</p>
      <h1>Entities</h1>
      <p className="page-description">
        This page is ready for the entity list and management workflows.
      </p>
      <div className="empty-state">
        <h2>No entities to display yet</h2>
        <p>
          The backend entity-listing API has not been connected. We'll add it
          once its route and response contract are confirmed.
        </p>
      </div>
    </div>
  );
}

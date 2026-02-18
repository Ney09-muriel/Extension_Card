import "../stylesheets/Cards.css"

export const ExtensionCard = ({ icon, name, description, enabled }) => {
  return (
    <div className="card">
      <div className="card-top">
        <div className="card-icon">{icon}</div>
        <div className="card-info">
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="card-bottom">
        <button className="btn-remove">Remove</button>
        <label className="toggle">
          <input type="checkbox" defaultChecked={enabled} />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </div>
  )
}
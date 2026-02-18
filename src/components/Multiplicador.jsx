import { ExtensionCard } from "./ExtensionCard";
export const CardGrid = ({ extensions }) => {
  return (
    <div className="section-cards">
      <div className="cards-grid">
        {extensions.map(ext => (
          <ExtensionCard 
            key={ext.id}
            icon={ext.icon}
            name={ext.name}
            description={ext.description}
            enabled={ext.enabled}
          />
        ))}
      </div>
    </div>
  )
}
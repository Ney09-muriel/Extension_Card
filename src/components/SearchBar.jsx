import "../stylesheets/SearchBar.css"

export const SearchBar = () => {
  return (
    <div className="section-searchbar">
      <div className="searchbar-brand">
        <div className="icon">⚙</div>
        <span>Extensions</span>
      </div>
      <div className="searchbar-input">
        <input type="text" placeholder="Search extensions..." />
      </div>
      <button className="searchbar-settings">⚙</button>
    </div>
  )
}
import './App.css'
import { SearchBar } from "./components/SearchBar.jsx"
import { Title } from './components/Title.jsx'
import { CardGrid } from './components/Multiplicador.jsx'


function App() {
  
  const extensions = [
    { id: 1, icon: "🔍", name: "DevLens", description: "Quickly inspect page layouts and visualize element boundaries.", enabled: true },
    { id: 2, icon: "🎨", name: "StyleSpy", description: "Instantly analyze and copy CSS from any webpage element.", enabled: true },
    { id: 3, icon: "⚡", name: "SpeedBoost", description: "Optimizes browser resource usage to accelerate page loading.", enabled: false },
    { id: 4, icon: "📋", name: "JSONWizard", description: "Formats, validates, and prettifies JSON responses in-browser.", enabled: true },
    { id: 5, icon: "🗂", name: "TabMaster Pro", description: "Organizes browser tabs into groups and sessions.", enabled: true },
    { id: 6, icon: "🖥", name: "ViewportBuddy", description: "Simulates various screen resolutions directly within the browser.", enabled: false },
    { id: 7, icon: "📝", name: "Markup Notes", description: "Enables annotation and notes directly onto webpages for collaborative debugging.", enabled: true },
    { id: 8, icon: "📐", name: "GridGuides", description: "Overlay customizable grids and alignment guides on any webpage.", enabled: false },
    { id: 9, icon: "🎨", name: "Palette Picker", description: "Instantly extracts color palettes from any webpage.", enabled: true },
    { id: 10, icon: "🔗", name: "LinkChecker", description: "Scans and highlights broken links on any page.", enabled: true },
    { id: 11, icon: "📸", name: "DOM Snapshot", description: "Capture and export DOM structures quickly.", enabled: false },
    { id: 12, icon: "💻", name: "ConsolePlus", description: "Enhanced developer console with advanced filtering and logging.", enabled: true },
  ]

  return (
    <div className="wrapper">
      <SearchBar />
      <Title />
      <CardGrid extensions={extensions} />
    </div>
  )
}

export default App
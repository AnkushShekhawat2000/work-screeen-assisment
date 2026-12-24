import { useState } from "react";

import Sidebar from "./components/Sidebar"
import Header from "./components/Header";
import workData from "./data/work-items.json";

import "./App.css";
import WorkDashboard from "./components/WorkDashboard";

function App() {

  const [activeItem, setActiveItem] = useState("All work");
  const baseItems = Array.isArray(workData.items) ? workData.items : [];
  const [loadMode, setLoadMode] = useState("normal");
  const [items, setItems] = useState(baseItems);
  const [team, setTeam] = useState("Remix");
  const [darkMode, setDarkMode] = useState(false);

  const changeLoadMode = (mode) => {
    setLoadMode(mode);
    if (mode === "empty") {
      setItems([]);
    } else if (mode === "large") {
      setItems(
        Array.from({ length: 250 }, (_, index) => {
          const source = baseItems[index % baseItems.length];
          return {
            ...source,
            id: `${source.id}-${Math.floor(index / baseItems.length) + 1}`,
            owners: [...(source.owners || [])],
          };
        })
      );
    } else {
      setItems(baseItems);
    }
  };

  return (
    <div className={`app-layout${darkMode ? " dark-theme" : ""}`}>

     
      <Sidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
        items={items}
        today={workData.today}
      />

     
      <div className="workspace">

      
        <Header
          pageTitle={activeItem}
          today={workData.today}
          team={team}
          onTeamChange={setTeam}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((previous) => !previous)}
        />

      
        <main className="main-content">

           <WorkDashboard
             activeNavigation={activeItem}
             onNavigationChange={setActiveItem}
             items={items}
             onItemsChange={setItems}
             loadMode={loadMode}
             onLoadModeChange={changeLoadMode}
             darkMode={darkMode}
           />

        </main>

      </div>

    </div>
  );
}

export default App;
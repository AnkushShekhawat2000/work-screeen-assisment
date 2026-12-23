import { useState } from "react";

import Sidebar from "./components/Sidebar"
import Header from "./components/Header";

import "./App.css";

function App() {

  const [activeItem, setActiveItem] = useState("All work");

  return (
    <div className="app-layout">

     
      <Sidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
      />

     
      <div className="workspace">

      
        <Header pageTitle={activeItem} />

      
        <main className="main-content">

          <div className="page-heading">
            <h1>{activeItem}</h1>

            <p>
              Manage and track all your production work.
            </p>
          </div>

          <div className="content-placeholder">
            Dashboard content will appear here.
          </div>

        </main>

      </div>

    </div>
  );
}

export default App;
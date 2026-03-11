import { useState } from "react"
import "./App.scss"
import Dock from "./components/Dock"
import Nav from "./components/Nav"
import Cli from "./components/windows/Cli"
import Github from "./components/windows/Github"
import Note from "./components/windows/Note"
import Resume from "./components/windows/Resume"
import Spotify from "./components/windows/Spotify"
 

function App() {
 
  const [windowState,setWindowsState]=useState({
    github:false,
    note:false,
    resume:false,
    spotify:false,
    cli:false,
  })



  return (
  <main>
    <Nav/>
    <Dock  windowState={windowState} setWindowsState={setWindowsState}/>

    { windowState.github && <Github windowName="github" setWindowsState={setWindowsState} />}
      { windowState.note && <Note windowName="note" setWindowsState={setWindowsState} />}
      { windowState.resume && <Resume windowName="resume" setWindowsState={setWindowsState} />}
      { windowState.spotify && <Spotify windowName="spotify" setWindowsState={setWindowsState} />}
      { windowState.cli && <Cli windowName="cli" setWindowsState={setWindowsState} />}
  </main>
  )
}

export default App

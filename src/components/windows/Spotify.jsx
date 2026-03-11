import React from 'react'
import Macwindow from './Macwindow'
import "./spotify.scss"

function Spotify({ windowName, setWindowsState }) {
  return (
    <div>
        <Macwindow width='20vw' windowName={windowName} setWindowsState={setWindowsState}>
            <div className="spotify-window">
                <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1DX4ff8snKBqu9?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
        </Macwindow>
    </div>
  )
}

export default Spotify
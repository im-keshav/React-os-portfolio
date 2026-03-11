import React from 'react'
import Macwindow from './Macwindow'
import "./resume.scss"

function Resume({windowName,setWindowsState}) {
  return (
    <Macwindow windowName={windowName} setWindowsState={setWindowsState}>
        <div className="resume-window">
            <iframe src="/resume.pdf" frameborder="0"></iframe>
        </div>
    </Macwindow>
  )
}

export default Resume
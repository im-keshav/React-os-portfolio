import React from "react";
import "./dock.scss";

function Dock({ windowName ,setWindowsState }) {
  const openExternal = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <footer className=" dock">
        <div
          onClick={() => {
            setWindowsState((state) => ({ ...state, github:true }));
          }}
          className="icon github"
        >
          <img src="/dock-icons/github.svg" alt="" />
        </div>
        <div
          onClick={() => {
            setWindowsState((state) => ({ ...state, note:true }));
          }}
          className="icon note"
        >
          <img src="/dock-icons/note.svg" alt="" />
        </div>
        <div
          onClick={() => {
            setWindowsState((state) => ({ ...state, resume:true }));
          }}
          className="icon pdf"
        >
          <img src="/dock-icons/pdf.svg" alt="" />
        </div>
        <div
          onClick={() => {
            openExternal("https://calendar.google.com/");
          }}
          className="icon calender"
        >
          <img src="/dock-icons/calender.svg" alt="" />
        </div>
        <div
          onClick={() => {
            setWindowsState((state) => ({ ...state, spotify:true }));
          }}
          className="icon spotify"
        >
          <img src="/dock-icons/spotify.svg" alt="" />
        </div>
        <div
          onClick={() => {
            window.open("mailto:mehtakeshav029@gmail.com","_blank");
          }}
          className="icon mail"
        >
          <img src="/dock-icons/mail.svg" alt="" />
        </div>
        <div
          onClick={() => {
            openExternal("https://www.linkedin.com/in/keshav-mehta-a21397329/");
          }}
          className="icon link"
        >
          <img src="/dock-icons/link.svg" alt="" />
        </div>
        <div
          onClick={() => {
            setWindowsState((state) => ({...state, cli:true }));
          }}
          className="icon cli"
        >
          <img src="/dock-icons/cli.svg" alt="" />
        </div>
      </footer>
    </div>
  );
}

export default Dock;

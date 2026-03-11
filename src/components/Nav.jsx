import DateTime from "./DateTime"
import "./nav.scss"

function Nav() {
  return (
    <nav>
        <div className="left">
            <div className="apple-icons">
                <img src="./navbar-icons/apple.svg" alt="" />
            </div>
            <div className="nav-item">
                <p>OS</p>
            </div>
            <div className="nav-item">
                <p>File</p>
            </div>
            <div className="nav-item">
                <p>View</p>
            </div>
            <div className="nav-item">
                <p>Go</p>
            </div>
            <div className="nav-item">
                <p>Terminal</p>
            </div>
            <div className="nav-item">
                <p>Help</p>
            </div>
        </div>
        <div className="right">
            <div className="wifi-icon">
                <img src="./navbar-icons/wifi.svg" alt="" />
            </div>
            <div className="nav-item">
                <DateTime/>
            </div>
              
        </div>
    </nav>
  )
}

export default Nav
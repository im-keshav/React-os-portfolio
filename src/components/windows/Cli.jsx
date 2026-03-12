import React from 'react'
import Terminal from 'react-console-emulator'
import "./cli.scss"
import Macwindow from './Macwindow'

const Cli = ({ windowName, setWindowsState }) => {
    const commands = {
        about: {
            description: 'About me',
            usage: 'about',
            fn: () => 'I am a full-stack web developer passionate about building modern web applications with React, Node.js, and cloud technologies.'
        },
        skills: {
            description: 'List technical skills',
            usage: 'skills',
            fn: () => `Frontend: React, Vanilla JS, Sass, HTML/CSS ,SCSS
Backend: Node.js, Express, Python, 
Databases: MongoDB, PostgreSQL, MySQL
Tools: Git, Docker, Webpack, Vite
Cloud: AWS, Azure, Heroku`
        },
        projects: {
            description: 'View my projects',
            usage: 'projects',
            fn: () => `1. Portfolio Website - React + Vite
2. PicGAl - React + Redux
3. Task Management App - Next.js
4. Real-time Chat App - Socket.io
5. Coffee Shop - HTML/CSS + Vanilla JS`
        },
        experience: {
            description: 'Display work experience',
            usage: 'Fresher',
            fn: () => `Frontend Developer Intern @ Zidio Developer (May 2025 - Aug 2025)
  - Led development of 5+ React applications
  - Mentored junior developers

Frontend Developer Intern @ TechGrow (Feb 2025 - May 2025)
  - Built scalable APIs with Node.js
  - Designed responsive UIs with React`
        },
        contact: {
            description: 'Get contact information',
            usage: 'contact',
            fn: () => `Email: mehtakeshav029@gmail.com
Phone: +91 94664-77966
Location: Gurugram India`
        },
        github: {
            description: 'Open GitHub profile',
            usage: 'github',
            fn: () => {
                window.open('https://github.com/im-keshav', '_blank')
                return 'Opening GitHub...'
            }
        },
        resume: {
            description: 'Download resume',
            usage: 'resume',
            fn: () => 'Resume download started...'
        },
        social: {
            description: 'View social media links',
            usage: 'social',
            fn: () => `
LinkedIn: https://www.linkedin.com/in/keshav-mehta-a21397329/ `
        },
        echo: {
            description: 'Echo a passed string',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    }
  const welcomeMessage = `
╔════════════════════════════════════════╗
║     Welcome to My Portfolio CLI!       ║
╚════════════════════════════════════════╝

Hello! 👋 Welcome to my interactive portfolio. You can navigate through my work experience, skills, and projects using terminal commands.

Type 'help' to see all available commands, or try:
  • about     - Learn about me
  • skills    - View my technical skills
  • projects  - Check out my work
  • experience - See my career history
  • contact   - Get in touch

Happy exploring! 🚀
`

 


    return (
        <Macwindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'keshav:~$'}
                    promptLabelStyle={{ color: '#00ff00' }}
                />
            </div>
        </Macwindow>
    
    )
}

export default Cli
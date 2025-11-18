import { Link } from 'react-router-dom'

export default function NavBar() {
  const navbarStyle = {
    width: '100%',
    height: '5vh',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '0 2rem',
    fontFamily: 'Helvetica Neue',
  }

  const svgStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  }

  const linkStyle = {
    marginLeft: '2rem',
    cursor: 'pointer',
    zIndex: 1,
    color: 'white',
    textDecoration: 'none',
  }

  return (
    <div style={navbarStyle}>
      {/* Inline Group1.svg from public/Group1.svg - modified to use CSS variables */}
      <svg
        viewBox="0 0 1440 74"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={svgStyle}
        role="img"
        aria-label="Navigation background"
      >
        <path
          d="M625 -9.35547L624.5 -10L559.411 74H-14V-10H625V-9.35547Z"
          fill="#A100F1"
        />
        <path
          d="M566 73.4316L566.43 74L622.352 0H1115V74H566V73.4316Z"
          fill="#A100F1"
        />
        <path
          d="M566 73.4316L566.43 74L622.352 0H1115V74H566V73.4316Z"
          fill="#0F00F1"
        />
        <path
          d="M1596 -9.35547L1595.5 -10L1530.41 74H957V-10H1596V-9.35547Z"
          fill="#0F00F1"
        />
      </svg>

      <Link to="/kanban" style={linkStyle}>
        Kanban
      </Link>
      <Link to="/settings" style={linkStyle}>
        Settings
      </Link>
      <Link to="/about" style={linkStyle}>
        About
      </Link>
    </div>
  )
}

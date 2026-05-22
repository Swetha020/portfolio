export default function Header() {
  return (
    <>
      <div className="nav-bar">
        <h1 className="nav-brand">Swetha M</h1>
        <ul className="navbar-list">
          <li className="navbar-pills">
            <a href="#" className="links">
              About
            </a>
          </li>
          <li className="navbar-pills">
            <a href="#projects" className="links">
              Projects
            </a>
          </li>
          <li className="navbar-pills">
            <a href="#tech-stack" className="links">
              Technologies
            </a>
          </li>
        </ul>
        <ul className="contact-list">
          <li className="contact-pills">
            <a href="mailto:swetha00200@gmail.com" className="links">
              <i className="bi bi-envelope"></i> <span>Email</span>
            </a>
          </li>
          <li className="contact-pills">
            <a
              href="https://github.com/Swetha02
0"
              target="_blank"
              className="links"
            >
              <i className="bi bi-github"></i><span> Git Hub</span>
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}

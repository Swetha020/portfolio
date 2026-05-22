import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main className="main-content">
        <section className="introduction">
          <div className="shape line1"></div>
          <div className="shape line2"></div>
          <div className="shape circle"></div>
          <div className="intro-content">
            <h1>SWETHA MAHESH</h1>
            <hr className="divider" />
            <p className="title">Full-Stack Web Developer</p>
            <div className="about-section">
              <p className="about">
                Passionate developer crafting intuitive digital experiences with
                modern technologies.
              </p>
              <p className="about">
                Specializing in React, Node.js, and MongoDB to build scalable
                and user-centered applications.
              </p>
            </div>
          </div>
        </section>
        <section id="projects">
          <h1 className="heading">Projects</h1>
          <p className="section-description">
            {" "}
            Some Applications I have built{" "}
          </p>
          <hr />
          <div className="row">
            <div className="col-12 col-md-4 m-2">
              <div className="card wave-card">
                <div className="card-body">
                  <div className="card-img">
                    <img
                      src="/project1.jpg"
                      alt=""
                      className="card-img image"
                    />
                  </div>
                  <div className="card-content">
                    <h5>Furnicart - E-Commerce </h5>
                    <p>
                      Full-stack e-commerce management application for selling
                      furniture online
                    </p>
                    <div className="btn-holder">
                      <a
                        href="https://github.com/Swetha020/major-project1-frontend.git"
                        target="_blank"
                        className="card-btn"
                      >
                        View Code
                      </a>
                      <a
                        href="https://major-project1-frontend-six.vercel.app/"
                        target="_blank"
                        className="card-btn"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 m-2">
              <div className="card wave-card">
                <div className="card-body">
                  <div className="card-img">
                    <img
                      src="/project2.png"
                      alt=""
                      className="card-img image"
                    />
                  </div>
                  <div className="card-content">
                    <h5>Anvaya - CRM Management </h5>
                    <p>
                      CRM Management application to handle leads and lead
                      lifecyle.
                    </p>
                    <div className="btn-holder">
                      <a
                        href="https://github.com/Swetha020/major-project2-frontend.git"
                        target="_blank"
                        className="card-btn"
                      >
                        View Code
                      </a>
                      <a
                        href="https://major-project2-frontend.vercel.app/"
                        target="_blank"
                        className="card-btn"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="tech-stack">
          <div>
            <h1 className="heading">Tech Stack</h1>
            <p className="section-description">
              Technologies and tools I work with
            </p>
            <hr />
            <div className="row">
              <div className="col-12 col-md-4 tech-column">
                <h3 className="tech-heading">Frontend</h3>
                <ul className="tech-list">
                  <li>HTML5</li>
                  <li>CSS3</li>
                  <li>JavaScript</li>
                  <li>React.js</li>
                  <li>Bootstrap</li>
                </ul>
              </div>
              <div className="col-12 col-md-4 tech-column">
                <h3 className="tech-heading">Backend</h3>
                <ul className="tech-list">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Spring Boot</li>
                </ul>
              </div>
              <div className="col-12 col-md-4">
                <h3 className="tech-heading">Database</h3>
                <ul className="tech-list">
                  <li>MongoDB</li>
                  <li>Mongoose</li>
                  <li>MySQL</li>
                </ul>
              </div>
              <div className="col-12 col-md-4 tech-column">
                <h3 className="tech-heading">Tools and Platforms</h3>
                <ul className="tech-list">
                  <li>Git</li>
                  <li>GitHub</li>
                  <li>VS Code</li>
                  <li>Postman</li>
                  <li>Vercel</li>
                </ul>
              </div>
              <div className="col-12 col-md-4">
                <h3 className="tech-heading">Programming Languages</h3>
                <ul className="tech-list">
                  <li>Java</li>
                  <li>JavaScript</li>
                  <li>R Programming</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="contacts">
          <h1 className="heading">Contact</h1>
          <p className="section-description">
            Let's collaborate on something amazing together
          </p>
          <hr />
          <div className="row">
            <div className="col-12 col-md-4 ">
              <div className="card ">
                <div className="card-body contact-card">
                  <h2>GitHub</h2>
                  <hr />
                  <a href="https://github.com/Swetha020" target="_blank">
                    Follow me on GitHub
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 ">
              <div className="card ">
                <div className="card-body contact-card">
                  <h2>Email</h2>
                  <hr />
                  <p>swetha00200@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 ">
              <div className="card ">
                <div className="card-body contact-card">
                  <h2>Resume</h2>
                  <hr />
                  <a href="/Resume.pdf" download>
                    Download my Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;

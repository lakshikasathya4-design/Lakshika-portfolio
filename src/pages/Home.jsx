
function Home() {
  return (
    <section className="home-page">

      <div className="home-content">
        <p className="welcome">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          I'm <span>Lakshika P</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p className="description">
          B.Tech graduate in Artificial Intelligence and
          Machine Learning with knowledge of React.js,
          Node.js, Express.js and MongoDB. Passionate about
          building responsive web applications.
        </p>

        <a
          href="https://github.com/lakshikasathya4-design"
          target="_blank"
          rel="noreferrer"
          className="github-btn"
        >
          Visit My GitHub
        </a>
      </div>

      <div className="home-image">
        <img src="/profile.jpg" alt="Lakshika profile" />
      </div>

    </section>
  );
}

export default Home;

import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top">
        <h1 className="fs-2 text-center">Developer</h1>
      </div>

      <div
        className="row  p-3 text-muted"
        style={{ lineHeight: "1.9", fontSize: "1.3em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/LalitProfile.jpg"
            alt="team"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Lalit Bisht</h4>
          <h5>Developer, CEO</h5>
        </div>
        <div className="col-6 p-3">
          <p>
            Hello there! I'm Lalit Bisht, Aspiring Full Stack Developer with a
            passion for creating captivating and user-friendly front-end
            experiences. 💻 </p>
            <p>🎓 Education: Persuing MCA From DIT University. I've
            completed my bachelor's degree in commerce and successfully
            completed A Level and O Level courses from NIELIT, establishing a
            strong foundation for my journey into the world of technology. <br/>
            💡What Drives Me: My love for Front-End Development stems from the
            belief that a well-crafted user interface can transform a digital
            experience. I'm dedicated to translating ideas into visually
            appealing and functional designs.
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">Linkedin</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;

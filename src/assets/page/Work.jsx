const projects = [
  {
    title: "E-Commerce Website",
    desc: "React + Firebase",
  },
  {
    title: "Portfolio Website",
    desc: "React + CSS",
  },
  {
    title: "Dashboard",
    desc: "React + ChartJS",
  },
];

function Work() {
  return (
    <section id="work" className="work">

      <h2>My Work</h2>

      <div className="cards">

        {projects.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Work;
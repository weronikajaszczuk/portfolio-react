function About({ title, content }) {
  return (
    <section id="o-mnie">
      <h2>{title}</h2>
      <div className="about-content">
        <p>{content}</p>
      </div>
    </section>
  );
}

export default About;
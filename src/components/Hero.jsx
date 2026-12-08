function Hero({ greeting, description, ctaText, ctaLink, profileImage }) {
  return (
    <section id="hero">
      <div className="hero-text">
        <h1>{greeting}</h1>
        <p>{description}</p>
        <a href={ctaLink} className="btn hero-btn">
          {ctaText}
        </a>
      </div>

      <img src={profileImage} alt="Moje zdjęcie" className="profile-pic" />
    </section>
  );
}

export default Hero;
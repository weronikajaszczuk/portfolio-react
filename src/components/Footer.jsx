function Footer({ author, year, email }) {
  return (
    <footer>
      <p>
        &copy; {year} {author}. Projekt zaliczeniowy.
      </p>
      <p>
        Kontakt: <a href={`mailto:${email}`}>{email}</a>
      </p>
    </footer>
  );
}

export default Footer;
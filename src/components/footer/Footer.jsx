import "./footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex">
      <ul className="flex">
        <li>
          <a href="#up">Home</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <p>© {currentYear} Fawzy Basuony. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

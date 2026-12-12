import "./styles/footer.css";

const Footer = ({ status }) => {
  return (
    <footer className="footer">
      <span className="version">{__APP_VERSION__}</span>
      <p className="footer-text">
        Made with <span className="red">❤</span> in India.
      </p>
      <span className="status">{status?.value}</span>
    </footer>
  );
};

export default Footer;

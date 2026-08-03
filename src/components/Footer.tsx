const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container text-center">
        {/* Social Media Icons */}
        <div className="mb-3 d-flex justify-content-center gap-3">
          <a
            href="https://x.com/youb_bassaid"
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
          >
            <img
              src="/logo-twitter.svg"
              alt="Twitter"
              width="24"
              height="24"
              className="opacity-75 hover-opacity"
            />
          </a>
          <a
            href="https://www.facebook.com/bassaid.youb.98"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
          >
            <img
              src="/logo-facebook.svg"
              alt="Facebook"
              width="24"
              height="24"
              className="opacity-75 hover-opacity"
            />
          </a>
          <a
            href="https://www.instagram.com/youbbassaid5"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
          >
            <img
              src="/logo-instagram.svg"
              alt="Instagram"
              width="24"
              height="24"
              className="opacity-75 hover-opacity"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/youb-bassaid-b9b29619b/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <img
              src="/logo-linkedin.svg"
              alt="LinkedIn"
              width="24"
              height="24"
              className="opacity-75 hover-opacity"
            />
          </a>
        </div>
        <div className="small">
          <span>
            &copy; {new Date().getFullYear()} Youb Bassaid. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

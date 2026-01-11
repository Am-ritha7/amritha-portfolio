import { FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        © {new Date().getFullYear()} Amritha S. All Rights Reserved
      </p>

      <div style={styles.icons}>
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/amritha-s-4774b3325"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.icon}
        >
          <FaLinkedin />
        </a>

        {/* GitHub */}
        <a
          href="https://www.github.com/am-ritha7"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.icon}
        >
          <FaGithub />
        </a>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#020617",
    color: "#ffffff",
    padding: "30px 20px",
    textAlign: "center",
  },
  text: {
    marginBottom: "10px",
    fontSize: "14px",
  },
  icons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    fontSize: "26px",
  },
  icon: {
    color: "#38bdf8",
    transition: "0.3s",
  },
};

export default Footer;
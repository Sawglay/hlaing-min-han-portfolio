import React from "react";
export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Hlaing Min Han</span>
      <span>Made with intention. Built with React.</span>
      <a href="#home">Back to top</a>
    </footer>
  );
}

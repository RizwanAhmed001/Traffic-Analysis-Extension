import "./Footer.css"; // ✅ Import custom styles for footer

function Footer() {
  return (
    <footer className="footer">
      {/* ✅ Dynamic year using JavaScript Date */}
      <p>© {new Date().getFullYear()} Anslation. All rights reserved.</p>
    </footer>
  );
}

export default Footer; // ✅ Exporting Footer so it can be used in App.jsx

export default function Footer() {
  const footer = document.createElement("footer");

  footer.classList.add("footer");

  footer.innerHTML = `
    <p>&copy; 2026 My Website. All rights reserved.</p>
  `;

  return footer;
}

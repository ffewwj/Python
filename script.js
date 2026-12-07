
/* SUBMENU*/

function renderSubmenu() {
  const submenu = document.getElementById("submenu");

  if (!submenu) return;

  submenu.innerHTML = DISTRICTS.map(d => `
    <li>
      <a href="#places-${d.id}" data-close>
        ${d.name}
      </a>
    </li>
  `).join("");
}

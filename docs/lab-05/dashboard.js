const search = document.querySelector('#search');
const team = document.querySelector('#team-filter');
const rows = document.querySelector('#player-rows');
const toggle = document.querySelector('#dark-mode-toggle');

for (const name of [...new Set(data.map(player => player.team))].sort()) {
  team.add(new Option(name, name));
}

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = data.filter(player => player.name.toLowerCase().includes(query)
    && (team.value === 'all' || player.team === team.value));
  rows.replaceChildren();
  if (!filtered.length) {
    const message = rows.insertRow().insertCell();
    message.colSpan = 5;
    message.textContent = 'No matching players.';
  }
  for (const player of filtered) {
    const row = rows.insertRow();
    row.title = player.name;
    for (const value of [player.name, player.team, player.points, player.rebounds, player.assists]) {
      row.insertCell().textContent = value;
    }
  }
}
search.setAttribute('aria-label', 'Search players');
team.setAttribute('aria-label', 'Filter by team');
search.addEventListener('input', render);
team.addEventListener('change', render);
toggle.setAttribute('aria-pressed', 'false');
toggle.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark-mode');
  toggle.setAttribute('aria-pressed', String(dark));
});
rows.addEventListener('mouseover', event => event.target.closest('tr')?.classList.add('highlight'));
rows.addEventListener('mouseout', event => event.target.closest('tr')?.classList.remove('highlight'));
render();

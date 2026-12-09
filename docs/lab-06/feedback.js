const voteButtons = [...document.querySelectorAll('[data-vote]')];
const form = document.querySelector('form');
const status = document.querySelector('#status');
const cookiePath = new URL('.', location.href).pathname;
const cookie = name => document.cookie.split('; ').find(item => item.startsWith(name + '='))?.slice(name.length + 1);
function save(name, value, age = 2592000) {
  document.cookie = name + '=' + encodeURIComponent(value) + '; Max-Age=' + age + '; Path=' + cookiePath + '; SameSite=Lax';
}
function render() {
  const vote = cookie('cpit405_vote');
  for (const button of voteButtons) {
    const kind = button.dataset.vote;
    document.querySelector('#' + kind).value = Number(vote === kind);
    button.disabled = Boolean(vote);
    button.setAttribute('aria-pressed', String(vote === kind));
  }
  const comment = cookie('cpit405_comment');
  form.querySelector('button').disabled = Boolean(comment);
  const list = document.querySelector('#comments');
  list.replaceChildren();
  if (comment) {
    const item = document.createElement('li');
    item.textContent = decodeURIComponent(comment);
    list.append(item);
  }
}
for (const button of voteButtons) button.addEventListener('click', () => {
  if (cookie('cpit405_vote')) return;
  save('cpit405_vote', button.dataset.vote);
  status.textContent = 'Vote recorded.';
  render();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const comment = form.elements.comment.value.trim();
  if (cookie('cpit405_comment') || !comment) return;
  save('cpit405_comment', comment);
  form.reset();
  status.textContent = 'Comment posted.';
  render();
});
document.querySelector('#reset').addEventListener('click', () => {
  save('cpit405_vote', '', 0);
  save('cpit405_comment', '', 0);
  status.textContent = 'Feedback cleared.';
  render();
});
render();

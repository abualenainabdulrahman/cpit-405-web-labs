const form = document.querySelector('form');
const status = document.querySelector('#status');
const photos = document.querySelector('#photos');
const submit = form.querySelector('button');

function withXhr(url, key) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', url);
    request.responseType = 'json';
    request.timeout = 10000;
    request.setRequestHeader('Authorization', 'Client-ID ' + key);
    request.onload = () => request.status === 200 ? resolve(request.response) : reject(new Error('Unsplash returned ' + request.status));
    request.onerror = request.ontimeout = () => reject(new Error('Could not reach Unsplash.'));
    request.send();
  });
}

function readJson(response) {
  if (!response.ok) throw new Error('Unsplash returned ' + response.status);
  return response.json();
}
function withPromises(url, headers) {
  return fetch(url, { headers }).then(readJson);
}
async function withAwait(url, headers) {
  const response = await fetch(url, { headers });
  return await readJson(response);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const { key, query, method } = Object.fromEntries(new FormData(form));
  const url = new URL('https://api.unsplash.com/search/photos');
  url.search = new URLSearchParams({ query: query.trim(), per_page: 12 });
  const headers = { Authorization: 'Client-ID ' + key.trim() };
  submit.disabled = true;
  status.textContent = 'Searching…';
  photos.replaceChildren();
  try {
    const requests = {
      xhr: () => withXhr(url, key.trim()),
      promise: () => withPromises(url, headers),
      async: () => withAwait(url, headers)
    };
    const { results } = await requests[method]();
    for (const photo of results) {
      const card = document.createElement('article');
      const link = document.createElement('a');
      const image = document.createElement('img');
      const author = document.createElement('a');
      link.href = photo.links.html + '?utm_source=cpit405_lab&utm_medium=referral';
      image.src = photo.urls.small;
      image.alt = photo.alt_description || 'Unsplash photo';
      image.loading = 'lazy';
      author.href = photo.user.links.html + '?utm_source=cpit405_lab&utm_medium=referral';
      author.textContent = photo.user.name;
      link.append(image);
      card.append(link, 'Photo by ', author, ' on Unsplash');
      photos.append(card);
    }
    status.textContent = results.length ? results.length + ' photos' : 'No photos found.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

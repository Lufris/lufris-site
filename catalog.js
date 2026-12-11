const query = document.querySelector("#query");
const profile = document.querySelector("#profile");
const count = document.querySelector("#count");
const cards = [...document.querySelectorAll("#source-list li")];
const normalize = text => text.toLocaleLowerCase("ru").replaceAll("ё", "е").trim();

function filterSources() {
  const words = normalize(query.value).split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const card of cards) {
    const text = normalize(card.textContent + " " + card.dataset.terms);
    const matchesProfile = !profile.value || card.dataset.profiles.split(", ").includes(profile.value);
    card.hidden = !matchesProfile || !words.every(word => text.includes(word));
    if (!card.hidden) visible += 1;
  }
  count.textContent = visible ? `Найдено: ${visible} из ${cards.length}` : "По этому запросу источники не найдены.";
}

document.querySelector("#filters").hidden = false;
query.addEventListener("input", filterSources);
profile.addEventListener("change", filterSources);
filterSources();

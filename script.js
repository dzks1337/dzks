const categories = [
  ["👻 1. Halloweenowe postacie", [
    "Czarownica na miotle",
    "Wampir gryzący w szyję",
    "Zombie chodzące jak robot",
    "Duch straszący ludzi",
    "Szkielet tańczący makarenę",
    "Mumia owijająca się bandażami",
    "Wilkołak podczas przemiany",
    "Czarny kot przynoszący pecha"
  ]],
  ["🕸️ 2. Halloweenowe czynności", [
    "Zbieranie cukierków",
    "Wycinanie dyni",
    "Straszenie sąsiadów",
    "Uciekanie przed duchem",
    "Szukanie pająka w pokoju",
    "Otwieranie drzwi i krzyczenie „cukierek albo psikus”",
    "Latanie na miotle",
    "Przygotowywanie eliksiru"
  ]],
  ["🧟 3. Straszne stworzenia", [
    "Pająk",
    "Nietoperz",
    "Czarny kot",
    "Smok",
    "Potwór spod łóżka",
    "Olbrzymi szczur",
    "Krwiożercza roślina",
    "Morski potwór",
    "Frankenstein",
    "Straszydło z szafy"
  ]],
  ["😂 4. Śmieszne sytuacje", [
    "Wampir u dentysty",
    "Czarownica, której zepsuła się miotła",
    "Zombie na dyskotece",
    "Duch, który boi się ciemności",
    "Mumia na plaży",
    "Szkielet na siłowni",
    "Wampir jedzący czosnek",
    "Czarownica gotująca zupę",
    "Nietoperz z katarem",
    "Potwór, który zgubił zęby"
  ]],
  ["🎬 5. Filmy i bajki", [
    "Shrek",
    "Wednesday",
    "Harry Potter",
    "Hotel Transylwania",
    "Coco",
    "Rodzina Addamsów",
    "Scooby-Doo",
    "Kraina Lodu",
    "Król Lew",
    "Piękna i Bestia"
  ]],
  ["🧙 6. Magiczne przedmioty", [
    "Magiczna różdżka",
    "Kocioł z eliksirem",
    "Kryształowa kula",
    "Latający dywan",
    "Zaczarowane lustro",
    "Magiczna księga",
    "Trująca mikstura",
    "Peleryna niewidka",
    "Zatruty cukierek",
    "Zaklęta dynia"
  ]],
  ["😱 7. Emocje i reakcje", [
    "Ktoś zobaczył ducha",
    "Strach przed pająkiem",
    "Udawanie odważnego",
    "Panika",
    "Zaskoczenie",
    "Zakochanie w wampirze",
    "Obrzydzenie",
    "Śmiech złej czarownicy",
    "Ktoś został zamieniony w żabę",
    "Ktoś usłyszał dziwny hałas"
  ]],
  ["🧛 8. Trudne wyzwania – dla dorosłych", [
    "Wampir na pierwszej randce",
    "Zombie na rozmowie o pracę",
    "Czarownica po imprezie",
    "Duch płacący rachunki",
    "Szkielet u lekarza",
    "Wilkołak u fryzjera",
    "Mumia na lotnisku",
    "Drakula na diecie",
    "Potwór sprzątający mieszkanie",
    "Czarownica prowadząca samochód"
  ]],
  ["🎲 9. Kalambury w parach – pokażcie razem!", [
    "Dwie czarownice lecące na jednej miotle",
    "Wampir i jego ofiara",
    "Duch i egzorcysta",
    "Zombie i łowca zombie",
    "Kot i pies przebrane na Halloween",
    "Potwór i przestraszone dziecko",
    "Szkielet i lekarz",
    "Mumia i archeolog"
  ]],
  ["🍬 10. Zgadnij, co to za przedmiot", [
    "Dynia",
    "Miotła",
    "Trumna",
    "Pajęczyna",
    "Cukierek",
    "Kapelusz czarownicy",
    "Kociołek",
    "Nietoperz",
    "Świeca",
    "Czaszka"
  ]]
];

const categoryEl = document.getElementById("category");
const promptEl = document.getElementById("prompt");
const hintEl = document.getElementById("hint");
const modeEl = document.getElementById("mode");
const chosenEl = document.getElementById("chosen");

let previous = "";

// Wypełnij listę kategorii do wyboru.
categories.forEach((category, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = category[0];
  chosenEl.appendChild(option);
});

function draw() {
  const pool = modeEl.value === "choose"
    ? [categories[Number(chosenEl.value)]]
    : categories;

  let category;
  let item;
  let key;

  // Unikaj wylosowania dokładnie tego samego hasła dwa razy z rzędu.
  do {
    category = pool[Math.floor(Math.random() * pool.length)];
    item = category[1][Math.floor(Math.random() * category[1].length)];
    key = category[0] + "|" + item;
  } while (
    key === previous &&
    pool.reduce((total, current) => total + current[1].length, 0) > 1
  );

  previous = key;
  categoryEl.textContent = category[0];
  promptEl.textContent = item;
  hintEl.textContent = "Twoje hasło — pokaż je drużynie! 🤫";

  promptEl.classList.remove("pop");
  void promptEl.offsetWidth;
  promptEl.classList.add("pop");
}

// Pokaż lub ukryj wybór konkretnej kategorii.
modeEl.addEventListener("change", () => {
  chosenEl.hidden = modeEl.value !== "choose";
});

document.getElementById("draw").addEventListener("click", draw);
document.getElementById("again").addEventListener("click", draw);

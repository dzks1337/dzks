// DZKS_NOTIFY
function dzksnotify(niger, message, duration = 5000) {
  window.dispatchEvent(new MessageEvent('message', {
    data: {
      action: 'dzks_SENDNOTIFY',
      niger: niger,
      message: message,
      duration: duration
    }
  }));
}

function dzksTEST() {
    dzksnotify('TEST NOTIFICATION', "TEST", 1000);
}

window.addEventListener('message', (event) => {
  const dzksdata = event.data;
  switch (dzksdata.action) {
    case 'dzks_SENDNOTIFY':
      let id = Math.floor((Math.random() * 10000) + 1);
      let dzksNOTIFYJS = $('<div>').addClass('slide-in').attr('id', 'notify' + id);

      dzksNOTIFYJS.html(`
        <div class="dzksNOTIFYSECOND">
          <div class="dzksNOTIFYRIGHT">
            <div class="dzksNOTIFYTITLE"><i class="fas fa-exclamation-triangle"></i> ${dzksdata.niger}</div>
            <div class="dzksNOTIFYDESC">${dzksdata.message}</div>
          </div>
        </div>
      `);

      $('.dzksNOTIFYMAIN').append(dzksNOTIFYJS);

      setTimeout(() => {
        const dzksNOTIFYELEMENT = $('#notify' + id);
        dzksNOTIFYELEMENT.removeClass('slide-in').addClass('unfold');
        setTimeout(() => {
          dzksNOTIFYELEMENT.remove();
        }, 700);
      }, dzksdata.duration);
      break;
  }
});

// DZKS_CURSOR
document.body.addEventListener("mousemove", function (e) {
  $("#cursor").css({ top: e.pageY + "px", left: e.pageX + "px" });
});

// DZKS_TEXT
let currentIndex = 0;
const dzksTEXT = [
    "REKA REKE MYJE, PETLA KURWA NA SZYJE",
    // "DZKS INFORMATIONS FOR PLAYERS #2",
    // "DZKS INFORMATIONS FOR PLAYERS #3"
];

const dzkschange_text = function () {
    const text = dzksTEXT[currentIndex];
    currentIndex = (currentIndex + 1) % dzksTEXT.length;
    return text;
};

function updatedzks_text() {
    var dzksTextPanel = document.getElementById('dzkstext');
    dzksTextPanel.style.transform = 'scale(0.7)';
    dzksTextPanel.style.opacity = '0';
    setTimeout(function() {
        dzksTextPanel.innerText = dzkschange_text();
        dzksTextPanel.style.opacity = '1';
        dzksTextPanel.style.transform = 'scale(1)';
    }, 500);
}

document.addEventListener('DOMContentLoaded', function() {
    const dzksBACKGROUND = [
        'assets/dzksWALLPAPER.gif'
    ];
    const backgroundTransitionTime = 1000;
    // const backgroundChangeInterval = 10000;

    const backgroundElement = document.getElementById('dzksBACKGROUND');
    backgroundElement.src = dzksBACKGROUND[0];
    backgroundElement.style.transition = `opacity ${backgroundTransitionTime}ms ease-in-out`;
    
    document.getElementById('cursor').src = 'https://r2.fivemanage.com/FTv1NTb0wio4mEBWTvUWO/image/logo.png';
    
    updatedzks_text();
    setInterval(updatedzks_text, 8000);
    
    dzksnotify('Powiadomienie', "Witaj na stronie <span style=color:var(--dzksBLUEMAIN);> dzks.pro</span>", 10000);

    // setInterval(changeBackground, backgroundChangeInterval);
});

const canvas = document.getElementById('rain');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const raindrops = [];
for (let i = 0; i < 150; i++) {
  raindrops.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    length: Math.random() * 20 + 10,
    speed: Math.random() * 4 + 4
  });
}

function drawRain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(174,194,224,0.6)';
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';

  for (let i = 0; i < raindrops.length; i++) {
    const r = raindrops[i];
    ctx.beginPath();
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x, r.y + r.length);
    ctx.stroke();
    r.y += r.speed;
    if (r.y > canvas.height) {
      r.y = -r.length;
      r.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(drawRain);
}

let playersInfo = []
let searchResults = []
let currentSort = "id"
let lastSuccessfulData = []
let highlightedPlayers = [
    "313701223419346946", // dzks
    "1222550013381705750", // Megzia
    "561934997678850058", // Zuzia
]

let highlightedNicks = [
  "cool down",
  "luczi",
  "tinky winky",
]

async function displayPlayers() {
  try {
    const response = await fetch("https://servers-frontend.fivem.net/api/servers/single/mlz6pv", {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    })

    const data = await response.json()

    playersInfo = data.Data.players.map(player => ({
      name: player.name,
      id: player.id,
      identifiers: formatIdentifiers(player.identifiers),

      isHighlighted: highlightedPlayers.includes(
        player.identifiers.find(id => id.startsWith("discord:"))?.replace("discord:", "") || ""
      ),

      isNickHighlighted: highlightedNicks.includes(player.name.toLowerCase())
    }))

    lastSuccessfulData = playersInfo

    if (data.response) {
      document.getElementById("list").innerHTML = "Failed to load players list. We will try loading it in few seconds."
      document.getElementById("count").style.display = "none"
      document.getElementById("sort").style.display = "none"
      document.getElementById("navbar").style.display = "none"
    } else {
      document.getElementById("count").style.display = "block"
      document.getElementById("sort").style.display = "flex"
      document.getElementById("navbar").style.display = "flex"
    }

    sortPlayers()
    updateDisplay(playersInfo)

    const playersCount = data.Data.clients
    const maxPlayers = data.Data.sv_maxclients
    document.getElementById("title").innerHTML = `<span class="colored-text">MiamiRP</span> | Players: <span class="colored-text">${playersCount}</span>/${maxPlayers}`
  } catch (error) {
    if (lastSuccessfulData.length > 0) {
      updateDisplay(lastSuccessfulData)
    } else {
      document.getElementById("list").innerHTML = "Waiting for the list to load... This may take few seconds.<br>(it always takes some time on first load)"
      document.getElementById("count").style.display = "none"
      document.getElementById("sort").style.display = "none"
      document.getElementById("navbar").style.display = "none"
    }
  }
}

function sortPlayers() {
  playersInfo.sort((a, b) => {

    if (a.isNickHighlighted && !b.isNickHighlighted) return -1
    if (!a.isNickHighlighted && b.isNickHighlighted) return 1

    if (a.isHighlighted && !b.isHighlighted) return -1
    if (!a.isHighlighted && b.isHighlighted) return 1

    return currentSort === "name"
      ? a.name.localeCompare(b.name, "pl", { sensitivity: "base" })
      : a.id - b.id
  })
}

function SortButtonAbc() {
  currentSort = "name"
  sortPlayers()
  updateDisplay(playersInfo)
}

function SortButtonId() {
  currentSort = "id"
  sortPlayers()
  updateDisplay(playersInfo)
}

function searchPlayers() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase().trim()
  if (searchTerm === "") {
    updateDisplay(playersInfo)
    return
  }
  searchResults = playersInfo.filter(player =>
    player.name.toLowerCase().includes(searchTerm) ||
    player.id.toString().includes(searchTerm) ||
    player.identifiers.toLowerCase().includes(searchTerm)
  )
  updateDisplay(searchResults)
}

document.getElementById("searchInput").addEventListener("input", searchPlayers)

document.getElementById("searchInput").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchPlayers()
  }
})

function updateDisplay(players) {
  const playerListHTML = players.map(player => `
    <div id="player-card" style="${(player.isHighlighted || player.isNickHighlighted)? "border-color:rgba(31, 98, 161, 0.37); background:rgba(24, 47, 70, 1)": ""}">
      <div id="player-info">
        <p id="player-title">${player.name}</p>
        <p id="player-id">[${player.id}]</p>
      </div>
      <div id="player-identifiers">${player.identifiers}</div>
    </div>
  `).join("")

  document.getElementById("list").innerHTML = playerListHTML || "Can't find player"
}

function formatIdentifiers(identifiers) {
  let discord = identifiers.find(id => id.startsWith("discord:"))?.replace("discord:", "") || "No ID"
  let steam = identifiers.find(id => id.startsWith("steam:"))?.replace("steam:", "") || "No HEX"
  let license = identifiers.find(id => id.startsWith("license:"))?.replace("license:", "") || "No License"

  return `
    <div id="top">
      <div class="identifier" id="discord">
        <p class="name">Discord ID:</p>
        <p class="value">${discord}</p>
      </div>
      <div class="identifier" id="steam">
        <p class="name">Steam HEX:</p>
        <p class="value">${steam}</p>
      </div>
    </div>
    <div class="identifier" id="license">
      <p class="name">Rockstar License:</p>
      <p class="value">${license}</p>
    </div>
  `
}

displayPlayers()
setInterval(displayPlayers, 7000)


drawRain();
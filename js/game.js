const player = {
  stats: {
    courage: 6,
    focus: 5,
    luck: 4
  },
  items: {
    card: false,
    foil: false,
    source: false,
    timeline: false,
    interview: false
  }
};

let currentScene = "start";
let lastFeedback = "";

const scenes = {
  start: {
    chapter: "Startseite",
    title: "Das Netzarchiv",
    text: "Nach Mitternacht flackert im Keller der Hochschule ein Forschungsterminal auf. Auf dem Bildschirm steht: SPIDER-MAN DOSSIER VERVOLLSTÄNDIGEN?",
    choices: [
      { label: "Direkt ins Comic-Archiv gehen", detail: "Schnell, aber die Nachtrecherche ist riskant.", next: "elevator" },
      { label: "Vorher im Foyer nach dem Leihschein suchen", detail: "Vielleicht liegt noch eine Archivkarte herum.", next: "foyer", item: "card" },
      { label: "Die Seminar-Notizen am Terminal lesen", detail: "Mehr Kontext, dafür weniger Zeit.", next: "notes", stat: "focus", delta: 1 }
    ]
  },
  notes: {
    chapter: "Vorbereitung",
    title: "Notizen zur Comicgeschichte",
    text: "Die Notizen ordnen die Hefte nach Jahrzehnten: Debüt, ikonische Nebenfiguren, wichtige Neustarts, Variantencover und moderne Sammlerkultur.",
    choices: [
      { label: "Eine grobe Zeitleiste speichern", detail: "Inventar: Zeitleiste.", next: "foyer", item: "timeline" },
      { label: "Direkt mit dem neuen Fokus ins Magazin", detail: "Du überspringst das Foyer.", next: "elevator" }
    ]
  },
  foyer: {
    chapter: "Foyer",
    title: "Der vergessene Leihschein",
    text: "Zwischen alten Programmheften liegt eine Archivkarte. Darauf steht: Frühe Spider-Man-Ausgaben nur mit Quellenvermerk ausgeben.",
    choices: [
      { label: "Archivkarte einstecken und zum Keller gehen", detail: "Inventar: Archivkarte.", next: "elevator" },
      { label: "Die Aushänge zur Werkschau lesen", detail: "Du findest eine Kontaktperson für ein Interview.", next: "foyer_interview", item: "interview" },
      { label: "Die Recherche auf morgen verschieben", detail: "Eine vorsichtige, aber langsame Entscheidung.", next: "ending_safe" }
    ]
  },
  foyer_interview: {
    chapter: "Foyer",
    title: "Eine Stimme aus dem Seminar",
    text: "Auf dem Aushang steht eine kurze Erinnerung einer früheren Studentin: Sie hat im Archiv über Comic-Fandom und Sammlerpreise geforscht.",
    choices: [
      { label: "Interview-Notiz mitnehmen", detail: "Hilft bei einer lebendigen Ausstellung.", next: "elevator" },
      { label: "Noch einmal die Seminar-Notizen prüfen", detail: "Mehr Ordnung im Kopf.", next: "notes", stat: "focus", delta: 1 }
    ]
  },
  elevator: {
    chapter: "Kellerzugang",
    title: "Magazin Ebene -3",
    text: "Der Aufzug hält vor einem klimatisierten Magazin. Ein Lesegerät schützt die Vitrinen mit den Heften zur frühen Spider-Man-Geschichte.",
    choices: [
      { label: "Archivkarte am Lesegerät benutzen", detail: "Benötigt die Archivkarte.", next: "archive", requires: "card" },
      { label: "Durch die Seitentür ins Magazin schlüpfen", detail: "Mutprobe. Scheitern kostet Fokus.", next: "archive", check: "courage", difficulty: 8, failNext: "lost" },
      { label: "Erst den Lesesaal aufsuchen", detail: "Sicherer Weg zu Kontext und Katalogdaten.", next: "reading_room" },
      { label: "Wieder nach oben fahren", detail: "Manchmal ist Rückzug eine Entscheidung.", next: "ending_leave" }
    ]
  },
  reading_room: {
    chapter: "Lesesaal",
    title: "Der Katalog der Sammler",
    text: "Im Lesesaal stehen gebundene Register. Sie nennen Druckdaten, Übersetzer, deutsche Ausgaben und Hinweise auf Leihgaben.",
    choices: [
      { label: "Katalogdaten abschreiben", detail: "Inventar: Zeitleiste.", next: "archive", item: "timeline" },
      { label: "Den Nachtwächter nach einer Vitrine fragen", detail: "Glücksprobe. Vielleicht kennt er eine Abkürzung.", next: "curator_note", check: "luck", difficulty: 7, failNext: "archive" },
      { label: "Zum Magazin zurückgehen", detail: "Ohne zusätzliche Hinweise.", next: "elevator" }
    ]
  },
  curator_note: {
    chapter: "Lesesaal",
    title: "Die Notiz des Kurators",
    text: "Der Nachtwächter findet eine alte Kuratorennotiz: Eine Wanderausstellung suchte genau diese Spider-Man-Chronik als Leihgabe.",
    choices: [
      { label: "Notiz als Interview-Beleg speichern", detail: "Inventar: Interview-Notiz.", next: "archive", item: "interview" },
      { label: "Die Spur im Archiv weiterverfolgen", detail: "Direkt zu den Vitrinen.", next: "archive" }
    ]
  },
  lost: {
    chapter: "Zwischenraum",
    title: "Der Restaurierungsraum",
    text: "Zwischen Säurefrei-Boxen findest du eine UV-Schutzfolie. Sie macht verblasste Randnotizen lesbar, aber du verlierst Zeit und Konzentration.",
    onEnter() {
      player.stats.focus = Math.max(1, player.stats.focus - 1);
      player.items.foil = true;
      lastFeedback = "Fokus -1, UV-Folie erhalten.";
    },
    choices: [
      { label: "Dem Licht der Leselampe folgen", detail: "Zurück in Richtung Comic-Archiv.", next: "archive" }
    ]
  },
  archive: {
    chapter: "Archiv",
    title: "Panels, Papier, Provenienz",
    text: "In den Vitrinen liegen Nachdrucke, Variantencover und Notizen zur Publikationsgeschichte. Ein Terminal verlangt einen belastbaren Quellenvermerk.",
    choices: [
      { label: "Randnotizen mit der UV-Folie lesen", detail: "Benötigt UV-Folie. Gibt den Quellenvermerk frei.", next: "terminal", requires: "foil", item: "source" },
      { label: "Karteikarten zur Erstveröffentlichung sortieren", detail: "Fokusprobe. Kann den Quellenvermerk sichtbar machen.", next: "terminal", check: "focus", difficulty: 7, item: "source", failNext: "alarm" },
      { label: "Die Register mit deiner Zeitleiste abgleichen", detail: "Benötigt Zeitleiste. Führt zu einer kuratierten Ausstellung.", next: "curation", requires: "timeline" },
      { label: "Die Interview-Notiz neben die Hefte legen", detail: "Benötigt Interview-Notiz. Macht die Geschichte persönlicher.", next: "oral_history", requires: "interview" },
      { label: "Ohne Quellenvermerk eine Vitrine öffnen", detail: "Glücksprobe mit hohem Risiko.", next: "ending_secret", check: "luck", difficulty: 10, failNext: "alarm" }
    ]
  },
  curation: {
    chapter: "Kuratorische Spur",
    title: "Die Chronik nimmt Form an",
    text: "Mit der Zeitleiste sortierst du die Hefte nicht nur nach Seltenheit, sondern nach Entwicklung: Figuren, Themen, Drucktechnik und Fankultur.",
    choices: [
      { label: "Die Chronik am Terminal einreichen", detail: "Gibt den Quellenvermerk frei.", next: "terminal", item: "source" },
      { label: "Nach einer passenden Leihgabe suchen", detail: "Fokusprobe für ein neues Ende.", next: "ending_museum", check: "focus", difficulty: 9, failNext: "terminal", item: "source" }
    ]
  },
  oral_history: {
    chapter: "Mündliche Geschichte",
    title: "Mehr als Papier",
    text: "Die Interview-Notiz erinnert daran, dass Comicgeschichte nicht nur aus Daten besteht. Sie besteht aus Leserinnen, Sammlern, Debatten und Lieblingsheften.",
    choices: [
      { label: "Die Stimme in die Ausstellung einbauen", detail: "Gibt den Quellenvermerk frei.", next: "terminal", item: "source" },
      { label: "Eine Audioführung skizzieren", detail: "Mutprobe für ein neues Ende.", next: "ending_audio", check: "courage", difficulty: 9, failNext: "terminal", item: "source" }
    ]
  },
  terminal: {
    chapter: "Terminal",
    title: "Quellenvermerk bestätigt",
    text: "Das Terminal akzeptiert deine Angaben zur Comicgeschichte. Es fragt, ob die digitale Ausstellung veröffentlicht oder die Originale geschont werden sollen.",
    choices: [
      { label: "Digitale Ausstellung veröffentlichen", detail: "Wissen freigeben.", next: "ending_open", requires: "source" },
      { label: "Originale konservatorisch sperren", detail: "Bestand schützen, Recherche dokumentieren.", next: "ending_seal", requires: "source" },
      { label: "Eine kuratierte Wanderausstellung vorschlagen", detail: "Benötigt Zeitleiste.", next: "ending_museum", requires: "timeline" },
      { label: "Eine Audioführung aus der Interview-Notiz bauen", detail: "Benötigt Interview-Notiz.", next: "ending_audio", requires: "interview" }
    ]
  },
  alarm: {
    chapter: "Alarm",
    title: "Rote Lampen, raschelndes Papier",
    text: "Ein Signalton zerreißt die Stille. Die Klimaanlage fährt hoch, und alle Vitrinen verriegeln sich automatisch.",
    choices: [
      { label: "Den Ausgang nehmen", detail: "Das Archiv lässt dich gehen.", next: "ending_leave" },
      { label: "Trotzdem nach der Variantensammlung suchen", detail: "Mutprobe für ein verborgenes Ende.", next: "ending_secret", check: "courage", difficulty: 11, failNext: "ending_safe" }
    ]
  },
  ending_open: {
    chapter: "Ende 1",
    title: "Digitale Ausstellung",
    text: "Am Morgen ist die Ausstellung online: eine sauber belegte Zeitreise durch die Geschichte der Spider-Man-Comics.",
    ending: true
  },
  ending_seal: {
    chapter: "Ende 2",
    title: "Bestand gerettet",
    text: "Du sperrst die Originale und veröffentlichst nur geprüfte Scans. Der Bestand bleibt geschützt, die Recherche bleibt nachvollziehbar.",
    ending: true
  },
  ending_secret: {
    chapter: "Ende 3",
    title: "Die Variantensammlung",
    text: "Hinter einer Schublade liegt eine kleine Sammlung seltener Druckvarianten. Du hast das geheime Ende gefunden.",
    ending: true
  },
  ending_leave: {
    chapter: "Ende 4",
    title: "Rückzug",
    text: "Du verlässt das Gebäude. Später siehst du in jedem Rasterdruck ein Muster, das dir bekannt vorkommt.",
    ending: true
  },
  ending_safe: {
    chapter: "Ende 5",
    title: "Recherche vertagt",
    text: "Du vertagst die Nachtrecherche. Eine Woche später ist der Bestand neu katalogisiert, aber der geheimnisvolle Hinweis fehlt.",
    ending: true
  },
  ending_museum: {
    chapter: "Ende 6",
    title: "Wanderausstellung",
    text: "Deine Chronik überzeugt die Kuratorinnen. Die Hefte reisen als gesicherte Leihgaben durch mehrere Hochschulen, begleitet von deiner Zeitleiste.",
    ending: true
  },
  ending_audio: {
    chapter: "Ende 7",
    title: "Stimmen im Archiv",
    text: "Aus deiner Interview-Notiz entsteht eine Audioführung. Besucher hören nicht nur Fakten, sondern auch, warum diese Comics Menschen jahrzehntelang beschäftigt haben.",
    ending: true
  }
};

const chapterLabel = document.querySelector("#chapter-label");
const sceneTitle = document.querySelector("#scene-title");
const sceneText = document.querySelector("#scene-text");
const choiceList = document.querySelector("#choice-list");
const inventoryList = document.querySelector("#inventory-list");
const feedback = document.querySelector("#feedback");
const manualDialog = document.querySelector("#manual-dialog");

document.querySelector("#manual-button").addEventListener("click", () => manualDialog.showModal());
document.querySelector("#restart-button").addEventListener("click", restartGame);

function renderScene() {
  const scene = scenes[currentScene];

  if (typeof scene.onEnter === "function" && !scene.visited) {
    scene.onEnter();
    scene.visited = true;
  }

  chapterLabel.textContent = scene.chapter;
  sceneTitle.textContent = scene.title;
  sceneText.textContent = scene.text;
  feedback.textContent = lastFeedback;
  updateStats();
  updateInventory();
  updateChoices(scene);
}

function updateStats() {
  document.querySelector("#stat-courage").textContent = player.stats.courage;
  document.querySelector("#stat-focus").textContent = player.stats.focus;
  document.querySelector("#stat-luck").textContent = player.stats.luck;
}

function updateInventory() {
  const labels = {
    card: "Archivkarte",
    foil: "UV-Folie",
    source: "Quellenvermerk",
    timeline: "Zeitleiste",
    interview: "Interview-Notiz"
  };
  const items = Object.entries(player.items).filter(([, value]) => value);
  inventoryList.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "leer";
    inventoryList.append(empty);
    return;
  }

  items.forEach(([key]) => {
    const item = document.createElement("li");
    item.textContent = labels[key];
    inventoryList.append(item);
  });
}

function updateChoices(scene) {
  choiceList.innerHTML = "";

  const choices = scene.ending
    ? [{ label: "Neu starten", detail: "Ein anderer Weg führt zu einem anderen Ende.", restart: true }]
    : scene.choices;

  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.innerHTML = `${choice.label}<small>${choice.detail}</small>`;
    button.addEventListener("click", () => handleChoice(choice));
    choiceList.append(button);
  });
}

function handleChoice(choice) {
  if (choice.restart) {
    restartGame();
    return;
  }

  if (choice.requires && !player.items[choice.requires]) {
    lastFeedback = "Dafür fehlt dir noch etwas im Inventar.";
    renderScene();
    return;
  }

  if (choice.check && !passesCheck(choice.check, choice.difficulty)) {
    if (choice.item) {
      player.items[choice.item] = true;
    }
    currentScene = choice.failNext;
    lastFeedback = `Probe auf ${labelForStat(choice.check)} gescheitert.`;
    renderScene();
    return;
  }

  if (choice.stat && Number.isFinite(choice.delta)) {
    player.stats[choice.stat] = Math.max(1, player.stats[choice.stat] + choice.delta);
    lastFeedback = `${labelForStat(choice.stat)} ${choice.delta > 0 ? "+" : ""}${choice.delta}.`;
  }

  if (choice.item) {
    player.items[choice.item] = true;
    lastFeedback = `${labelForItem(choice.item)} erhalten.`;
  } else if (choice.check) {
    lastFeedback = `Probe auf ${labelForStat(choice.check)} gelungen.`;
  } else if (!choice.stat) {
    lastFeedback = "";
  }

  currentScene = choice.next;
  renderScene();
}

function passesCheck(stat, difficulty) {
  const roll = Math.ceil(Math.random() * 6);
  const value = player.stats[stat] + roll;
  lastFeedback = `Wurf: ${value} gegen ${difficulty}.`;
  return value >= difficulty;
}

function labelForStat(stat) {
  return {
    courage: "Mut",
    focus: "Fokus",
    luck: "Glück"
  }[stat];
}

function labelForItem(item) {
  return {
    card: "Archivkarte",
    foil: "UV-Folie",
    source: "Quellenvermerk",
    timeline: "Zeitleiste",
    interview: "Interview-Notiz"
  }[item];
}

function restartGame() {
  player.stats.courage = 6;
  player.stats.focus = 5;
  player.stats.luck = 4;
  Object.keys(player.items).forEach((key) => {
    player.items[key] = false;
  });
  Object.values(scenes).forEach((scene) => {
    scene.visited = false;
  });
  currentScene = "start";
  lastFeedback = "";
  renderScene();
}

renderScene();

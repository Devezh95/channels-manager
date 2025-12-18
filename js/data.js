let channels = [
  {
    id: 1,
    name: "Канал 268",
    stage: "Воронка Неразобранное",
    profile: "4234234324",
    status: "unauthorized",
  },
  {
    id: 2,
    name: "Канал 270",
    stage: "Воронка Неразобранное",
    profile: "8923473244",
    status: "authorized",
  },
  {
    id: 3,
    name: "Канал 278",
    stage: "Воронка Неразобранное",
    profile: "54364564564",
    status: "unauthorized",
  },
  {
    id: 4,
    name: "Канал 279",
    stage: "Воронка Неразобранное",
    profile: "2142341234",
    status: "unauthorized",
  },
  {
    id: 5,
    name: "Канал 280",
    stage: "Воронка Неразобранное",
    profile: "12342134234",
    status: "unauthorized",
  },
];

let channelToDelete = null;

function saveToLocalStorage() {
  localStorage.setItem("telegramChannels", JSON.stringify(channels));
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem("telegramChannels");

  if (saved) {
    try {
      channels = JSON.parse(saved);
    } catch (error) {
      console.error("Ошибка при загрузке данных:", error);
    }
  }
}

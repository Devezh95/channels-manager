function renderChannels(data) {
  const tbody = document.getElementById("channelsBody");
  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #999; font-size: 14px;">Нет каналов. Добавьте новый канал.</td></tr>';
    return;
  }

  data.forEach((channel) => {
    const row = document.createElement("tr");
    const statusClass =
      channel.status === "authorized"
        ? "status-authorized"
        : "status-unauthorized";

    row.innerHTML = `
            <td>${channel.name}</td>
            <td>${channel.stage}</td>
            <td>
                <strong>ID:</strong>
                Профиль<br> ${channel.profile}
            </td>
            <td>
                <span class="status ${statusClass}">
                    Авторизуйтесь
                </span>
            </td>
            <td>
                <div class="actions-menu">
                    <button class="btn-menu" onclick="toggleMenu(event, ${channel.id})">
                        ⋮
                    </button>
                    <div class="dropdown-menu" id="menu-${channel.id}">
                        <button class="dropdown-item" onclick="editChannel(${channel.id})">
                            ⚙️ Настройки
                        </button>
                        <button class="dropdown-item delete-item" onclick="deleteChannel(${channel.id})">
                            🗑️ Удалить сессию
                        </button>
                    </div>
                </div>
            </td>
        `;

    tbody.appendChild(row);
  });
}

function toggleMenu(event, channelId) {
  event.stopPropagation();

  const menu = document.getElementById(`menu-${channelId}`);

  document.querySelectorAll(".dropdown-menu.show").forEach((m) => {
    if (m.id !== `menu-${channelId}`) {
      m.classList.remove("show");
    }
  });

  menu.classList.toggle("show");
}

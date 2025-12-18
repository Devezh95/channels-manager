function addOrUpdateChannel(event) {
  event.preventDefault();

  const name = document.getElementById("channelName").value;
  const stage = document.getElementById("channelStage").value;
  const profile = document.getElementById("channelId").value;

  const editId = document.getElementById("channelForm").dataset.editId;

  if (editId) {
    const channel = channels.find((ch) => ch.id == editId);
    if (channel) {
      channel.name = name;
      channel.stage = stage;
      channel.profile = profile;
    }

    renderChannels(channels);
    saveToLocalStorage();
    closeModal();
  } else {
    if (channels.length >= 10) {
      alert("❌ Максимум 10 каналов! Удалите один из существующих каналов.");
      return;
    }

    let newId = 1;
    for (let i = 1; i <= 10; i++) {
      if (!channels.find((ch) => ch.id === i)) {
        newId = i;
        break;
      }
    }

    const newChannel = {
      id: newId,
      name: name,
      stage: stage,
      profile: profile,
      status: "unauthorized",
    };

    channels.unshift(newChannel);
    saveToLocalStorage();
    renderChannels(channels);
    showQRCode(newChannel);
  }
}

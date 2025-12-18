function openModal() {
  const modal = document.getElementById("modalAddChannel");
  modal.classList.add("show");
}

function closeModal() {
  const modal = document.getElementById("modalAddChannel");
  modal.classList.remove("show");

  document.getElementById("channelForm").reset();
  delete document.getElementById("channelForm").dataset.editId;

  document.getElementById("tabForm").classList.add("active");
  document.getElementById("tabQR").classList.remove("active");
}

function closeDeleteModal() {
  const modal = document.getElementById("modalDeleteChannel");
  modal.classList.remove("show");
  channelToDelete = null;
}

function deleteChannel(channelId) {
  const channel = channels.find((ch) => ch.id === channelId);

  if (channel) {
    channelToDelete = channelId;
    document.getElementById("deleteChannelName").textContent = channel.name;

    const modal = document.getElementById("modalDeleteChannel");
    modal.classList.add("show");
  }
}

function confirmDelete() {
  if (channelToDelete !== null) {
    channels = channels.filter((ch) => ch.id !== channelToDelete);
    renderChannels(channels);
    saveToLocalStorage();
    closeDeleteModal();
  }
}

function editChannel(channelId) {
  const channel = channels.find((ch) => ch.id === channelId);

  if (channel) {
    document.getElementById("channelName").value = channel.name;
    document.getElementById("channelStage").value = channel.stage;
    document.getElementById("channelId").value = channel.profile;

    document.getElementById("channelForm").dataset.editId = channelId;

    document.getElementById("tabForm").classList.add("active");
    document.getElementById("tabQR").classList.remove("active");

    openModal();
  }
}

function setupEventListeners() {
  document
    .getElementById("addChannelBtn")
    .addEventListener("click", function () {
      document.getElementById("channelForm").reset();
      delete document.getElementById("channelForm").dataset.editId;

      document.getElementById("tabForm").classList.add("active");
      document.getElementById("tabQR").classList.remove("active");

      openModal();
    });

  document.querySelectorAll(".close").forEach((closeBtn) => {
    closeBtn.addEventListener("click", function () {
      if (this.closest("#modalAddChannel")) {
        closeModal();
      } else if (this.closest("#modalDeleteChannel")) {
        closeDeleteModal();
      }
    });
  });

  document
    .getElementById("channelForm")
    .addEventListener("submit", addOrUpdateChannel);

  document
    .getElementById("searchInput")
    .addEventListener("input", function (event) {
      searchChannels(event.target.value);
    });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".actions-menu")) {
      document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
        menu.classList.remove("show");
      });
    }
  });

  window.addEventListener("click", function (event) {
    const addModal = document.getElementById("modalAddChannel");
    const deleteModal = document.getElementById("modalDeleteChannel");

    if (event.target === addModal) {
      closeModal();
    }

    if (event.target === deleteModal) {
      closeDeleteModal();
    }
  });
}

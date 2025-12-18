document.addEventListener("DOMContentLoaded", function () {
  loadFromLocalStorage();
  renderChannels(channels);
  setupEventListeners();
});

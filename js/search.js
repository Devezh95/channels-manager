function searchChannels(query) {
  const lowerQuery = query.toLowerCase();

  const filtered = channels.filter(
    (channel) =>
      channel.name.toLowerCase().includes(lowerQuery) ||
      channel.stage.toLowerCase().includes(lowerQuery) ||
      channel.profile.toLowerCase().includes(lowerQuery)
  );

  renderChannels(filtered);
}

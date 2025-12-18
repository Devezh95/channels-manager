function showQRCode(channel) {
  document.getElementById("tabForm").classList.remove("active");
  document.getElementById("tabQR").classList.add("active");

  document.getElementById("qrChannelName").textContent = `Канал №${channel.id}`;

  const qrContainer = document.getElementById("qrCodeContainer");
  qrContainer.innerHTML = "";

  const qrCode = new QRCodeStyling({
    width: 180,
    height: 180,
    data: String(channel.id),
    dotsOptions: {
      color: "#222",
      type: "square",
    },
  });

  qrCode.append(qrContainer);
}

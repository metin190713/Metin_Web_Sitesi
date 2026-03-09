const mapTarget = document.getElementById("hobby-map");

if (mapTarget) {
  const map = L.map("hobby-map").setView([41.0082, 28.9784], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap katkıları'
  }).addTo(map);

  L.marker([41.0136, 28.9550])
    .addTo(map)
    .bindPopup("İstanbul'da gezmeyi sevdiğim bölge")
    .openPopup();
}

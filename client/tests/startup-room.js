// The same reading interval before cabin navigation, for both baseline and candidate.
const fixture = JSON.parse(document.getElementById("startup-room-config").textContent);
setTimeout(() => location.replace(fixture.target), 1500);

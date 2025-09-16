function tambahJadwal() {
  const matkul = document.getElementById("matkul").value;
  const jam = document.getElementById("jam").value;
  if (matkul && jam) {
    const list = document.getElementById("jadwalList");
    const item = document.createElement("li");
    item.textContent = `${matkul} - ${jam}`;
    list.appendChild(item);
    simpanData("jadwal", matkul + " - " + jam);
  }
}

function tambahTugas() {
  const tugas = document.getElementById("tugas").value;
  const deadline = document.getElementById("deadline").value;
  if (tugas && deadline) {
    const list = document.getElementById("tugasList");
    const item = document.createElement("li");
    item.textContent = `${tugas} (Deadline: ${deadline})`;
    list.appendChild(item);
    simpanData("tugas", tugas + " - " + deadline);
    notifikasi(`Tugas baru: ${tugas} deadline ${deadline}`);
  }
}

function simpanData(key, value) {
  let data = JSON.parse(localStorage.getItem(key)) || [];
  data.push(value);
  localStorage.setItem(key, JSON.stringify(data));
}

function notifikasi(pesan) {
  if (Notification.permission === "granted") {
    new Notification(pesan);
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        new Notification(pesan);
      }
    });
  }
}

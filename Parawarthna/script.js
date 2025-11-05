const form = document.getElementById("ticketForm");
const qrContainer = document.getElementById("qrcode");
const downloadBtn = document.getElementById("downloadBtn");

let currentCanvas = null;
let currentTicketNumber = "";

form.addEventListener("submit", function (e) {
  e.preventDefault();
  qrContainer.innerHTML = "";
  downloadBtn.style.display = "none";

  const ticketNumber = document.getElementById("ticketNumber").value;
  const name = document.getElementById("name").value;
  const telephone = document.getElementById("telephone").value;

  const qrData = `Ticket No: ${ticketNumber}\nName: ${name}\nPhone: ${telephone}`;

  new QRCode(qrContainer, {
    text: qrData,
    width: 200,
    height: 200,
  });

  // wait until QR is rendered
  setTimeout(() => {
    const canvas = qrContainer.querySelector("canvas");
    if (canvas) {
      currentCanvas = canvas;
      currentTicketNumber = ticketNumber;
      downloadBtn.style.display = "block";
    }
  }, 500);
});

downloadBtn.addEventListener("click", function () {
  if (!currentCanvas) return;

  // Create a new canvas to combine QR + text
  const qrWidth = currentCanvas.width;
  const qrHeight = currentCanvas.height;
  const newCanvas = document.createElement("canvas");
  const ctx = newCanvas.getContext("2d");

  newCanvas.width = qrWidth;
  newCanvas.height = qrHeight + 40; // space for text

  // Draw QR code
  ctx.drawImage(currentCanvas, 0, 0);

  // Add text (ticket number)
  ctx.font = "bold 18px Arial";
  ctx.fillStyle = "#000000";
  ctx.textAlign = "center";
  ctx.fillText(`Ticket No: ${currentTicketNumber}`, qrWidth / 2, qrHeight + 25);

  // Convert to JPG and download
  const image = newCanvas.toDataURL("image/jpeg");
  const link = document.createElement("a");
  link.href = image;
  link.download = "ticket_qrcode.jpg";
  link.click();
});

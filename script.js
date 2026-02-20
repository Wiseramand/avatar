const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const flyer = new Image();
flyer.src = "flyer.png";

let userImage = null;

const circle = {
  x: 540,
  y: 720,
  radius: 198
};

// estado da imagem
let imgX = circle.x;
let imgY = circle.y;
let imgScale = 1;
let isDragging = false;
let startX, startY;

// carregar flyer
flyer.onload = () => {
  drawCanvas();
};

// upload imagem
document.getElementById("upload").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    userImage = new Image();
    userImage.src = event.target.result;
    userImage.onload = () => {
      imgX = circle.x;
      imgY = circle.y;
      imgScale = 1;
      drawCanvas();
    };
  };
  reader.readAsDataURL(file);
});

// desenhar tudo
function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (userImage) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // manter proporção da imagem
    const imgWidth = userImage.width * imgScale;
    const imgHeight = userImage.height * imgScale;

    ctx.drawImage(
      userImage,
      imgX - imgWidth / 2,
      imgY - imgHeight / 2,
      imgWidth,
      imgHeight
    );

    ctx.restore();
  }

  ctx.drawImage(flyer, 0, 0, canvas.width, canvas.height);
}

// 🖱️ arrastar imagem
canvas.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.offsetX - imgX;
  startY = e.offsetY - imgY;
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  imgX = e.offsetX - startX;
  imgY = e.offsetY - startY;
  drawCanvas();
});

canvas.addEventListener("mouseup", () => {
  isDragging = false;
});

canvas.addEventListener("mouseleave", () => {
  isDragging = false;
});

// 🔍 zoom com scroll do rato
canvas.addEventListener("wheel", (e) => {
  if (!userImage) return;
  e.preventDefault();
  const zoom = e.deltaY < 0 ? 0.05 : -0.05;
  imgScale += zoom;
  imgScale = Math.max(0.1, Math.min(3, imgScale)); // limite mínimo menor para melhor ajuste
  drawCanvas();
});

function downloadImage() {
  canvas.toBlob(function(blob) {
    if (!blob) {
      alert("Erro ao gerar imagem.");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "flyer-personalizado.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }, "image/png");
}
document.getElementById("download").addEventListener("click", downloadImage);

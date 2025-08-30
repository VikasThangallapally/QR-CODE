function onScanSuccess(decodedText) {
  document.getElementById("scanResult").innerText = decodedText;
}

function onScanError(errorMessage) {
  console.warn("QR Scan Error: ", errorMessage);
}

let html5QrcodeScanner = new Html5QrcodeScanner(
  "reader", 
  { fps: 10, qrbox: 250 }
);
html5QrcodeScanner.render(onScanSuccess, onScanError);

document.getElementById("generateBtn").addEventListener("click", () => {
  let qrInput = document.getElementById("qrInput").value.trim();
  let qrCodeDiv = document.getElementById("qrcode");
  qrCodeDiv.innerHTML = ""; // Clear old QR

  if (qrInput === "") {
    alert("Please enter some text or a URL!");
    return;
  }

  new QRCode(qrCodeDiv, {
    text: qrInput,
    width: 200,
    height: 200
  });
});

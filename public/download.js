async function downloadCsv() {
  const response = await fetch("/v1/orders/csv-export");
  const blob = await response.blob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "orders.csv";
  link.click();
}

document.getElementById("download-csv").addEventListener("click", downloadCsv);

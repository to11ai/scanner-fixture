async function loadOrders() {
  const response = await fetch("/v1/orders");
  const orders = await response.json();
  const table = document.getElementById("orders");
  table.innerHTML = orders
    .map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.status}</td></tr>`)
    .join("");
}

async function downloadCsv() {
  const response = await fetch("/v1/orders/csv-export");
  const blob = await response.blob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "orders.csv";
  link.click();
}

document.getElementById("download-csv").addEventListener("click", downloadCsv);
loadOrders();

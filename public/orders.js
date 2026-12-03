async function loadOrders() {
  const response = await fetch("/v1/orders");
  const orders = await response.json();
  const table = document.getElementById("orders");
  table.innerHTML = orders
    .map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.status}</td></tr>`)
    .join("");
}

loadOrders();

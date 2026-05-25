const productionFallback = `id,producto,cantidad,fecha
P001,Cafe molido,25,2026-05-20
P002,Pan integral,40,2026-05-20
P003,Jugo natural,18,2026-05-21
P004,Galletas de avena,30,2026-05-21`;

const inventoryFallback = [
  {
    id: "I001",
    producto: "Cafe molido",
    categoria: "Bebidas",
    stock: 80,
    ubicacion: "Bodega A"
  },
  {
    id: "I002",
    producto: "Pan integral",
    categoria: "Panaderia",
    stock: 55,
    ubicacion: "Estante 2"
  },
  {
    id: "I003",
    producto: "Jugo natural",
    categoria: "Bebidas",
    stock: 34,
    ubicacion: "Refrigerador 1"
  },
  {
    id: "I004",
    producto: "Galletas de avena",
    categoria: "Snacks",
    stock: 60,
    ubicacion: "Estante 4"
  }
];

document.addEventListener("DOMContentLoaded", init);

async function init() {
  const productionCsv = await loadText("data/produccion_base.csv", productionFallback);
  const inventoryData = await loadJson("data/inventario_base.json", inventoryFallback);
  const productionData = parseCsv(productionCsv);
  const messages = validateData(productionData, inventoryData);

  renderProduction(productionData);
  renderInventory(inventoryData);
  renderMessages(messages);
}

async function loadText(path, fallback) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error("Archivo no disponible");
    }
    return await response.text();
  } catch (error) {
    return fallback;
  }
}

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error("Archivo no disponible");
    }
    return await response.json();
  } catch (error) {
    return fallback;
  }
}

function parseCsv(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  const headers = lines[0].split(",").map((header) => header.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((value) => value.trim());
    return headers.reduce((record, header, index) => {
      record[header] = values[index] || "";
      return record;
    }, {});
  });
}

function validateData(productionData, inventoryData) {
  const messages = [];
  const productionHeaders = ["id", "producto", "cantidad", "fecha"];
  const inventoryFields = ["id", "producto", "categoria", "stock", "ubicacion"];

  messages.push(checkHeaders(productionData, productionHeaders, "El CSV tiene encabezados claros."));
  messages.push(checkRequiredFields(productionData, productionHeaders, "El CSV no tiene campos vacios."));
  messages.push(checkRequiredFields(inventoryData, inventoryFields, "El JSON no tiene campos obligatorios vacios."));
  messages.push(checkNonNegative(productionData, "cantidad", "El CSV no tiene cantidades negativas."));
  messages.push(checkNonNegative(inventoryData, "stock", "El JSON no tiene stock negativo."));
  messages.push(checkDuplicates(productionData, "id", "El CSV no tiene identificadores duplicados."));
  messages.push(checkDuplicates(inventoryData, "id", "El JSON no tiene identificadores duplicados."));

  return messages;
}

function checkHeaders(records, requiredHeaders, successText) {
  const firstRecord = records[0] || {};
  const valid = requiredHeaders.every((header) => Object.prototype.hasOwnProperty.call(firstRecord, header));
  return {
    ok: valid,
    text: valid ? successText : "Faltan encabezados requeridos en el CSV."
  };
}

function checkRequiredFields(records, fields, successText) {
  const valid = records.every((record) =>
    fields.every((field) => String(record[field] ?? "").trim() !== "")
  );
  return {
    ok: valid,
    text: valid ? successText : "Hay campos vacios que deben revisarse."
  };
}

function checkNonNegative(records, field, successText) {
  const valid = records.every((record) => Number(record[field]) >= 0);
  return {
    ok: valid,
    text: valid ? successText : `Hay valores negativos en ${field}.`
  };
}

function checkDuplicates(records, field, successText) {
  const values = records.map((record) => record[field]);
  const valid = new Set(values).size === values.length;
  return {
    ok: valid,
    text: valid ? successText : `Hay datos duplicados en ${field}.`
  };
}

function renderProduction(records) {
  const table = document.querySelector("#productionTable");
  table.innerHTML = records.map((record) => `
    <tr>
      <td>${record.id}</td>
      <td>${record.producto}</td>
      <td>${record.cantidad}</td>
      <td>${record.fecha}</td>
    </tr>
  `).join("");
}

function renderInventory(records) {
  const table = document.querySelector("#inventoryTable");
  table.innerHTML = records.map((record) => `
    <tr>
      <td>${record.id}</td>
      <td>${record.producto}</td>
      <td>${record.categoria}</td>
      <td>${record.stock}</td>
      <td>${record.ubicacion}</td>
    </tr>
  `).join("");
}

function renderMessages(messages) {
  const list = document.querySelector("#validationList");
  const badge = document.querySelector("#statusBadge");
  const hasErrors = messages.some((message) => !message.ok);

  list.innerHTML = messages.map((message) => `
    <li class="${message.ok ? "" : "error"}">${message.text}</li>
  `).join("");

  badge.textContent = hasErrors ? "Revisar datos" : "Datos correctos";
  badge.className = `badge ${hasErrors ? "warning" : "ok"}`;
}

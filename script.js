const form = document.getElementById('productForm');
const previewTable = document.querySelector('#previewTable tbody');
const historyTable = document.querySelector('#historyTable tbody');
const emitirViaBtn = document.getElementById('emitirVia');
const exportarExcelBtn = document.getElementById('exportarExcel');
let totalProdutos = 0;
let totalVias = 0;

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const barcode = document.getElementById('barcode').value;
  const nome = document.getElementById('nome').value;
  const quantidade = document.getElementById('quantidade').value;
  const observacao = document.getElementById('observacao').value;

  previewTable.innerHTML = `
    <tr>
      <td>${barcode}</td>
      <td>${nome}</td>
      <td>${quantidade}</td>
      <td>${observacao}</td>
    </tr>
  `;

  totalProdutos++;
  document.getElementById('totalProdutos').innerText = totalProdutos;
});

emitirViaBtn.addEventListener('click', function() {
  const row = previewTable.querySelector('tr');
  if (!row) return alert('Nenhum produto para emitir.');

  const cols = row.querySelectorAll('td');
  const barcode = cols[0].innerText;
  const nome = cols[1].innerText;
  const quantidade = cols[2].innerText;
  const observacao = cols[3].innerText;
  const data = new Date().toLocaleString();

  const historyRow = document.createElement('tr');
  historyRow.innerHTML = `
    <td>${barcode}</td>
    <td>${nome}</td>
    <td>${quantidade}</td>
    <td>${observacao}</td>
    <td>${data}</td>
  `;
  historyTable.appendChild(historyRow);

  previewTable.innerHTML = '';
  form.reset();
  document.getElementById('barcode').focus();

  totalVias++;
  document.getElementById('totalVias').innerText = totalVias;

  alert('Via emitida com sucesso!');
});

function gerarCodigo() {
  const valor = document.getElementById('generateCode').value;
  const nome = document.getElementById('nomeCodigo').value || "Produto não informado";
  const quantidade = document.getElementById('quantidadeCodigo').value || "0";

  if (!valor) return alert('Digite um valor para gerar código.');

  JsBarcode("#barcodePreview", valor, {
    format: "CODE128",
    displayValue: true,
    fontSize: 14
  });

  let infoDiv = document.getElementById('barcodeInfo');
  infoDiv.innerHTML = `
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Quantidade:</strong> ${quantidade}</p>
  `;
}

document.getElementById('filtroHistorico').addEventListener('input', function() {
  const filtro = this.value.toLowerCase();
  const rows = historyTable.querySelectorAll('tr');
  rows.forEach(row => {
    const texto = row.innerText.toLowerCase();
    row.style.display = texto.includes(filtro) ? '' : 'none';
  });
});


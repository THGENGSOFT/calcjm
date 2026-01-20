// --- DADOS JM PLÁSTICOS ---
const rawData = [
    // CAIXAS DE LAJE OCTOGONAIS
    { cat: "CAIXAS DE LAJE", ref: "3545", desc: "Caixa de laje Octogonal Alta - Preta (Fardo 500un)", emb: 500, price: 0.96 },
    { cat: "CAIXAS DE LAJE", ref: "3545", desc: "Caixa de laje Octogonal Alta - Preta (Fardo 2000un)", emb: 2000, price: 0.86 },
    { cat: "CAIXAS DE LAJE", ref: "3545", desc: "Caixa de laje Octogonal Alta - Amarela (Fardo 500un)", emb: 500, price: 1.10 },
    { cat: "CAIXAS DE LAJE", ref: "3545", desc: "Caixa de laje Octogonal Alta - Amarela (Fardo 2000un)", emb: 2000, price: 0.96 },
    
    { cat: "CAIXAS DE LAJE", ref: "3542", desc: "Caixa de laje Octogonal Baixa - Preta (Fardo 300un)", emb: 300, price: 0.65 },
    { cat: "CAIXAS DE LAJE", ref: "3542", desc: "Caixa de laje Octogonal Baixa - Preta (Fardo 1000un)", emb: 1000, price: 0.58 },
    { cat: "CAIXAS DE LAJE", ref: "3542", desc: "Caixa de laje Octogonal Baixa - Amarela (Fardo 300un)", emb: 300, price: 0.80 },
    { cat: "CAIXAS DE LAJE", ref: "3542", desc: "Caixa de laje Octogonal Baixa - Amarela (Fardo 1000un)", emb: 1000, price: 0.65 },

    // CAIXAS DE LUZ 2X4
    { cat: "CAIXAS DE LUZ 2X4", ref: "3605", desc: "Caixa de Luz 2x4 - Preta (Fardo 2000un)", emb: 2000, price: 0.52 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3605", desc: "Caixa de Luz 2x4 - Preta (Fardo 5000un)", emb: 5000, price: 0.45 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3605", desc: "Caixa de Luz 2x4 - Preta (Fardo 10000un)", emb: 10000, price: 0.39 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3605", desc: "Caixa de Luz 2x4 - Preta (Fardo 15000un)", emb: 15000, price: 0.35 },
    
    { cat: "CAIXAS DE LUZ 2X4", ref: "3606", desc: "Caixa de Luz 2x4 - Amarela (Fardo 2000un)", emb: 2000, price: 0.58 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3606", desc: "Caixa de Luz 2x4 - Amarela (Fardo 5000un)", emb: 5000, price: 0.52 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3606", desc: "Caixa de Luz 2x4 - Amarela (Fardo 10000un)", emb: 10000, price: 0.46 },
    { cat: "CAIXAS DE LUZ 2X4", ref: "3606", desc: "Caixa de Luz 2x4 - Amarela (Fardo 15000un)", emb: 15000, price: 0.42 },

    // CAIXAS DE LUZ 4X4
    { cat: "CAIXAS DE LUZ 4X4", ref: "3540", desc: "Caixa de Luz 4x4 - Preta (Fardo 500un)", emb: 500, price: 0.73 },
    { cat: "CAIXAS DE LUZ 4X4", ref: "3540", desc: "Caixa de Luz 4x4 - Preta (Fardo 2000un)", emb: 2000, price: 0.58 },
    
    { cat: "CAIXAS DE LUZ 4X4", ref: "3640", desc: "Caixa de Luz 4x4 - Amarela (Fardo 500un)", emb: 500, price: 0.95 },
    { cat: "CAIXAS DE LUZ 4X4", ref: "3640", desc: "Caixa de Luz 4x4 - Amarela (Fardo 2000un)", emb: 2000, price: 0.79 },

    // CORREIO
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 50un)", emb: 50, price: 11.49 },
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 100un)", emb: 100, price: 10.39 },
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 200un)", emb: 200, price: 10.15 },
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 400un)", emb: 400, price: 9.89 },
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 1000un)", emb: 1000, price: 9.49 },
    { cat: "CORREIO", ref: "3545", desc: "Caixa Para Correspondência (Fardo 2000un)", emb: 2000, price: 9.29 }
];

// --- MAPA DE IMAGENS ---
const imageMap = {}; // Aguardando imagens

// --- FUNÇÕES ---

const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function groupBy(xs, key) {
    return xs.reduce((rv, x) => {
        (rv[x[key]] = rv[x[key]] || []).push(x);
        return rv;
    }, {});
}

const app = document.getElementById('app');
const groups = groupBy(rawData, 'cat');
let cart = {};

function getImagePath(ref) {
    const filename = imageMap[ref];
    if (filename) return `assets/img/${filename}`;
    return '';
}

function openImage(element) {
    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("img01").src = element.src;
}

function closeImage() {
    document.getElementById("imageModal").style.display = "none";
}

function renderTable() {
    let html = '';
    
    for (const [category, items] of Object.entries(groups)) {
        const catId = category.replace(/\s/g, '-');
        html += `<div class="category-block" id="block-${catId}">
                    <div class="category-header" onclick="toggleCategory('${catId}')">
                        <span>${category}</span>
                        <span class="category-subtotal" id="subtotal-${catId}">Subtotal: R$ 0,00</span>
                     </div>
                     <div class="table-responsive" id="table-container-${catId}">
                         <table>
                            <thead>
                                <tr>
                                    <th class="col-img">FOTO</th>
                                    <th class="col-ref">REF</th>
                                    <th class="col-desc">DESCRIÇÃO</th>
                                    <th class="col-emb">EMB</th>
                                    <th class="col-price">PREÇO UN</th>
                                    <th class="col-qty">FARDOS</th>
                                    <th class="col-total">TOTAL</th>
                                </tr>
                            </thead>
                            <tbody>`;
        
        items.forEach((item, index) => {
            const uniqueId = `${catId}-${index}`;
            const imgPath = getImagePath(item.ref);
            const imgTag = imgPath 
                ? `<img src="${imgPath}" class="product-thumb" onclick="openImage(this)" onerror="this.src='https://placehold.co/50x50?text=IMG'; this.onerror=null;">`
                : `<span style="font-size:0.8em; color:#ccc;">-</span>`;

            html += `<tr id="row-${uniqueId}">
                        <td class="col-img">${imgTag}</td>
                        <td class="col-ref">${item.ref}</td>
                        <td class="col-desc">${item.desc}</td>
                        <td class="col-emb">${item.emb}</td>
                        <td class="col-price">${formatCurrency(item.price)}</td>
                        <td class="col-qty">
                            <input type="number" min="0" 
                                   oninput="updateItem(this, ${item.price}, ${item.emb}, '${uniqueId}', '${category.replace(/'/g, "\\'")}', '${item.ref}', '${item.desc.replace(/'/g, "\\'")}')" 
                                   placeholder="0" id="input-${uniqueId}">
                        </td>
                        <td class="col-total" id="total-${uniqueId}">R$ 0,00</td>
                     </tr>`;
        });

        html += `</tbody></table></div></div>`;
    }
    app.innerHTML = html;
}

renderTable();

function updateItem(input, price, emb, uniqueId, category, ref, desc) {
    const qty = parseInt(input.value) || 0;
    const row = document.getElementById(`row-${uniqueId}`);
    
    if (qty > 0) {
        row.classList.add('active-row');
    } else {
        row.classList.remove('active-row');
    }

    // Cálculo Simples: (Preço Unitário * Qtd na Embalagem) * Numero de Fardos
    // Ex: (R$ 0,96 * 500) * 1 Fardo = R$ 480,00
    const totalLine = (price * emb) * qty;

    if (qty > 0) {
        cart[uniqueId] = {
            ref, desc, qty, price, emb,
            totalLine, category
        };
    } else {
        delete cart[uniqueId];
    }

    document.getElementById(`total-${uniqueId}`).innerText = formatCurrency(totalLine);
    recalculateTotals();
}

function recalculateTotals() {
    let grandTotal = 0;
    let grandVolumes = 0;
    const catSubtotals = {};

    Object.values(cart).forEach(item => {
        grandTotal += item.totalLine;
        grandVolumes += item.qty; // Soma quantidade de fardos

        if (!catSubtotals[item.category]) catSubtotals[item.category] = 0;
        catSubtotals[item.category] += item.totalLine;
    });

    // Atualiza Tela
    document.getElementById('grand-total-volumes').innerText = grandVolumes;
    document.getElementById('grand-total-final').innerText = formatCurrency(grandTotal);

    // Atualiza Print
    if(document.getElementById('print-total-volumes')) {
        document.getElementById('print-total-volumes').innerText = grandVolumes;
        document.getElementById('print-total-final').innerText = formatCurrency(grandTotal);
    }

    // Atualiza Subtotais
    document.querySelectorAll('.category-subtotal').forEach(el => {
        const catId = el.id.replace('subtotal-', '').replace(/-/g, ' '); 
        const matchingCat = Object.keys(catSubtotals).find(key => key.replace(/\s/g, '-') === el.id.replace('subtotal-', ''));
        const val = matchingCat ? catSubtotals[matchingCat] : 0;
        el.innerText = `Subtotal: ${formatCurrency(val)}`;
    });
}

function filterProducts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase(); // textContent para ler colunas ocultas
        const inputVal = row.querySelector('input').value;
        if (text.includes(term) || (inputVal && inputVal > 0)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });

    document.querySelectorAll('.category-block').forEach(block => {
        const visibleRows = block.querySelectorAll('tbody tr:not([style*="display: none"])');
        if(term.length > 0) {
            block.style.display = visibleRows.length > 0 ? '' : 'none';
        } else {
            block.style.display = '';
        }
    });
}

function generateWhatsApp() {
    if (Object.keys(cart).length === 0) {
        alert("O carrinho está vazio!");
        return;
    }

    const today = new Date().toLocaleDateString('pt-BR');
    let message = `*PEDIDO JM PLÁSTICOS - ${today}*\n`;
    message += `----------------------------------\n`;
    
    const itemsByCat = {};
    Object.values(cart).forEach(item => {
        if(!itemsByCat[item.category]) itemsByCat[item.category] = [];
        itemsByCat[item.category].push(item);
    });

    for(const [cat, items] of Object.entries(itemsByCat)) {
        message += `\n*${cat.toUpperCase()}*\n`; 
        items.forEach(item => {
            // Unidades totais = Qtd de fardos * Tamanho do fardo
            const totalUnits = item.qty * item.emb;
            const totalItem = item.totalLine.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            const priceUnit = item.price.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            
            message += `- [${item.ref}] ${item.desc}\n`;
            message += `   ${item.qty} Fardos (${totalUnits} un) x R$ ${priceUnit} = *R$ ${totalItem}*\n`;
        });
    }

    const totalGeral = document.getElementById('grand-total-final').innerText;
    
    message += `\n==================================\n`;
    message += `*TOTAL GERAL: ${totalGeral}*`;
    message += `\n==================================`;
    
    const encodedMsg = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMsg}`, '_blank');
}

function printOrder() {
    if (Object.keys(cart).length === 0) {
        if(!confirm("O carrinho está vazio. Deseja imprimir o catálogo em branco?")) {
            return;
        }
    }

    document.getElementById('print-date').innerText = `Data: ${new Date().toLocaleDateString('pt-BR')}`;

    const blocks = document.querySelectorAll('.category-block');
    blocks.forEach(block => {
        const hasActiveRow = block.querySelector('.active-row');
        if (hasActiveRow) {
            block.classList.add('has-items');
        } else {
            block.classList.remove('has-items');
        }
    });

    document.body.classList.add('printing-clean');
    window.print();

    setTimeout(() => {
        document.body.classList.remove('printing-clean');
    }, 500);
}

function resetForm() {
    if(confirm("Tem certeza que deseja limpar todo o pedido?")) {
        document.querySelectorAll('input[type="number"]').forEach(input => {
            input.value = '';
            input.dispatchEvent(new Event('input')); 
        });
        cart = {};
        recalculateTotals();
        document.querySelectorAll('tr').forEach(r => r.classList.remove('active-row'));
        document.getElementById('searchInput').value = '';
        filterProducts(); 
    }
}

function toggleCategory(catId) {
    const container = document.getElementById(`table-container-${catId}`);
    if (container.style.display === 'none') {
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}
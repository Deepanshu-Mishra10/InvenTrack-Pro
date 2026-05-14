let inventory = [
    { id: 1, name: "Pro Studio Display", price: 1599, stock: 8 },
    { id: 2, name: "Wireless Magic Trackpad", price: 129, stock: 24 },
    { id: 3, name: "USB-C Desktop Hub", price: 89, stock: 0 }
];

let suppliers = [
    { name: "Global Tech Distro", contact: "sales@globaltech.com", status: "Active", time: "3 Days" },
    { name: "Elite Logistics", contact: "support@elitelog.com", status: "Active", time: "5 Days" },
    { name: "Nordic Components", contact: "billing@nordic.se", status: "Inactive", time: "14 Days" }
];

document.addEventListener('DOMContentLoaded', () => {
    renderInventory();
    renderSuppliers();
    if (window.innerWidth >= 1024) {
        const sidebar = document.getElementById('sidebar');
        const main = document.getElementById('mainContent');
        sidebar.classList.add('active');
        main.classList.add('pushed');
    }
});

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
    document.getElementById('mainContent').classList.toggle('pushed');
}

// SPA SWITCHER LOGIC
function switchView(viewId) {
    // Hide all views
    document.querySelectorAll('.view-content').forEach(view => view.classList.add('hidden'));
    // Show selected view
    document.getElementById('view-' + viewId).classList.remove('hidden');
    
    // Update Header and UI
    document.getElementById('viewTitle').innerText = viewId;
    document.getElementById('headerActions').classList.toggle('hidden', viewId !== 'inventory');
    
    // Update Sidebar Navigation buttons
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
    document.getElementById('nav-' + viewId).classList.add('active');
}

function adjustQuantity(id, amount) {
    const item = inventory.find(i => i.id === id);
    if (item) {
        item.stock = Math.max(0, item.stock + amount);
        renderInventory();
    }
}

function renderInventory() {
    const tbody = document.getElementById('inventoryBody');
    tbody.innerHTML = '';
    inventory.forEach(item => {
        let dot = item.stock === 0 ? "bg-red-500 pulse-red" : (item.stock < 10 ? "bg-orange-500" : "bg-green-500");
        tbody.innerHTML += `
            <tr class="hover:bg-slate-50 transition">
                <td class="p-4">
                    <div class="flex items-center gap-3">
                        <div class="w-2 h-2 rounded-full ${dot}"></div>
                        <span class="font-bold text-slate-800">${item.name}</span>
                    </div>
                </td>
                <td class="p-4 font-bold">$${item.price}</td>
                <td class="p-4">
                    <div class="flex items-center gap-2 bg-slate-100 w-fit rounded-xl p-1 border">
                        <button onclick="adjustQuantity(${item.id}, -1)" class="w-8 h-8 hover:bg-white rounded-lg transition"><i class="fas fa-minus"></i></button>
                        <span class="w-8 text-center font-bold">${item.stock}</span>
                        <button onclick="adjustQuantity(${item.id}, 1)" class="w-8 h-8 hover:bg-white rounded-lg transition"><i class="fas fa-plus"></i></button>
                    </div>
                </td>
                <td class="p-4 text-center">
                    <button onclick="deleteProduct(${item.id})" class="text-slate-300 hover:text-red-500 transition"><i class="fas fa-trash-alt"></i></button>
                </td>
            </tr>`;
    });
    updateStats();
}

function renderSuppliers() {
    const sBody = document.getElementById('supplierBody');
    sBody.innerHTML = '';
    suppliers.forEach(s => {
        sBody.innerHTML += `
            <tr class="hover:bg-slate-50 transition text-sm">
                <td class="p-4 font-bold text-slate-800">${s.name}</td>
                <td class="p-4 text-slate-500">${s.contact}</td>
                <td class="p-4"><span class="px-3 py-1 rounded-full text-xs font-bold ${s.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}">${s.status}</span></td>
                <td class="p-4 font-medium text-slate-600">${s.time}</td>
            </tr>`;
    });
}

function updateStats() {
    const total = inventory.reduce((a, b) => a + b.stock, 0);
    const value = inventory.reduce((a, b) => a + (b.price * b.stock), 0);
    const low = inventory.filter(i => i.stock < 10).length;
    document.getElementById('totalItems').innerText = total;
    document.getElementById('totalValue').innerText = `$${(value/1000).toFixed(1)}k`;
    document.getElementById('lowStock').innerText = low;
}

function toggleModal(show) { document.getElementById('modal').classList.toggle('hidden', !show); }

function saveProduct() {
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const stock = document.getElementById('pStock').value;
    if(name && price && stock) {
        inventory.push({ id: Date.now(), name, price: parseFloat(price), stock: parseInt(stock) });
        renderInventory();
        toggleModal(false);
    }
}

function deleteProduct(id) {
    if(confirm("Delete product?")) {
        inventory = inventory.filter(i => i.id !== id);
        renderInventory();
    }
}
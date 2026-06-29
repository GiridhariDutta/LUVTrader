// Audited Real-World State based on Live luvtrader.com Audit
let state = {
    currentRole: 'client',
    faProfile: {
        name: 'Sarah Jenkins',
        base: 'DAL',
        employeeId: 'SW40921',
        seniority: 'Senior (12 Yrs)',
        subscriptionPlan: 'Premium Board Clearing ($250/mo)',
        subscriptionStatus: 'Active Subscription'
    },
    services: [
        { name: 'Premium Board Clearing', price: '$250/mo', description: 'Full-service board clearing with active monitoring, posting, and communication.' }
    ],
    requests: [
        { id: 'TR-8041', type: 'Premium Board Clearing', pairing: 'D4219', dates: 'July 04 - July 06', credit: '14.5 hrs', status: 'Active Watch', client: 'Sarah Jenkins', base: 'DAL', fee: '$250/mo + Clearing Fee' },
        { id: 'TR-8042', type: 'Managed Trip Swap', pairing: 'M1024 ➔ M1088', dates: 'July 10 - July 12', credit: '18.0 hrs', status: 'Pending Review', client: 'Michael Chang', base: 'MDW', fee: 'Subscription Included' },
        { id: 'TR-8043', type: 'Drop Trip (Give Away)', pairing: 'O3011', dates: 'July 15 - July 17', credit: '16.2 hrs', status: 'Cleared', client: 'Jessica Rodriguez', base: 'MCO', fee: 'Cleared & Billed' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    initViewSwitcher();
    renderRequests();
    setupFormListeners();
});

function initViewSwitcher() {
    const btnClient = document.getElementById('btn-client-view');
    const btnAdmin = document.getElementById('btn-admin-view');
    const clientSection = document.getElementById('client-view');
    const adminSection = document.getElementById('admin-view');

    btnClient.addEventListener('click', () => {
        btnClient.classList.add('active');
        btnAdmin.classList.remove('active');
        clientSection.classList.add('active');
        adminSection.classList.remove('active');
        state.currentRole = 'client';
    });

    btnAdmin.addEventListener('click', () => {
        btnAdmin.classList.add('active');
        btnClient.classList.remove('active');
        adminSection.classList.add('active');
        clientSection.classList.remove('active');
        state.currentRole = 'admin';
    });
}

function renderRequests() {
    // Render Client View
    const clientList = document.getElementById('client-request-list');
    if (clientList) {
        clientList.innerHTML = state.requests
            .filter(r => r.client === state.faProfile.name)
            .map(r => `
                <div style="padding: 16px; border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; background: #ffffff;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
                            <strong style="color: #1e3a8a; font-size: 16px;">Pairing ${r.pairing}</strong>
                            <span class="status-pill ${getStatusClass(r.status)}">${r.status}</span>
                        </div>
                        <div style="font-size: 13px; color: #64748b;">
                            <span>📅 ${r.dates}</span> &bull; <span>⏱️ ${r.credit}</span> &bull; <span>Service: Premium Board Clearing</span>
                        </div>
                    </div>
                    <div>
                        <button class="btn btn-sm" style="background: #f1f5f9; color: #1e3a8a; font-weight:bold;" onclick="viewDetails('${r.id}')">Track Board</button>
                    </div>
                </div>
            `).join('');
    }

    // Render Admin View
    const adminList = document.getElementById('admin-request-table-body');
    if (adminList) {
        adminList.innerHTML = state.requests.map(r => `
            <tr>
                <td><strong>${r.id}</strong></td>
                <td>${r.client}</td>
                <td><span style="background:#e2e8f0; padding:2px 8px; border-radius:4px; font-weight:bold; font-size:12px;">${r.base}</span></td>
                <td><span style="color:#1e3a8a; font-weight:600;">${r.type}</span></td>
                <td><strong>${r.pairing}</strong></td>
                <td>${r.dates}</td>
                <td><span class="status-pill ${getStatusClass(r.status)}">${r.status}</span></td>
                <td>
                    ${r.status !== 'Cleared' ? 
                        `<button class="btn btn-sm btn-success" onclick="executeTrade('${r.id}')">⚡ Clear & Notify FA</button>` : 
                        `<span style="color:#10b981; font-weight:bold; font-size:13px;">✓ Board Cleared</span>`}
                </td>
            </tr>
        `).join('');
    }

    // Update Stats
    document.getElementById('stat-total-req').innerText = state.requests.length;
    document.getElementById('stat-cleared-req').innerText = state.requests.filter(r => r.status === 'Cleared').length;
    document.getElementById('stat-mrr').innerText = '$' + (state.requests.length * 250).toLocaleString();
}

function getStatusClass(status) {
    if (status === 'Pending' || status === 'Pending Review') return 'status-pending';
    if (status === 'Active Watch') return 'status-active';
    if (status === 'Cleared') return 'status-cleared';
    return '';
}

function setupFormListeners() {
    const form = document.getElementById('trade-request-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const pairing = document.getElementById('input-pairing').value;
            const type = document.getElementById('select-type').value;
            const dates = document.getElementById('input-dates').value;
            const credit = document.getElementById('input-credit').value + ' hrs';

            const newReq = {
                id: 'TR-' + Math.floor(1000 + Math.random() * 9000),
                type: type,
                pairing: pairing,
                dates: dates,
                credit: credit,
                status: 'Active Watch',
                client: state.faProfile.name,
                base: state.faProfile.base,
                fee: '$250/mo Subscription'
            };

            state.requests.unshift(newReq);
            renderRequests();
            showToast(`🚀 Premium Board Clearing active for Pairing ${pairing}! Daily monitoring started.`);
            form.reset();
        });
    }
}

function executeTrade(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (req) {
        req.status = 'Cleared';
        renderRequests();
        showToast(`📲 Twilio SMS sent to ${req.client}: "Your board clearing for Pairing ${req.pairing} is CLEARED!"`);
    }
}

function viewDetails(reqId) {
    alert(`Request ${reqId} is managed under your $250/mo Premium Board Clearing plan. Active daily monitoring is underway.`);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>⚡</span> <div>${message}</div>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4500);
}

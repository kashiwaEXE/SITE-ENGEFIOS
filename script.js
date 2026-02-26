// Data Storage
const data = {
    inventory: [
        { id: 1, name: 'Cabo Flexível 10mm', code: 'CF-10MM-PR', quantity: 250, price: 'R$ 3,45/m', status: 'available' },
        { id: 2, name: 'Disjuntor Bipolar 50A', code: 'DJ-50A-BP', quantity: 45, price: 'R$ 89,90', status: 'available' },
        { id: 3, name: 'Tomada 20A Industrial', code: 'TOM-20A-IN', quantity: 120, price: 'R$ 15,50', status: 'available' },
        { id: 4, name: 'Quadro de Distribuição 24 Disj.', code: 'QD-24DIS', quantity: 8, price: 'R$ 450,00', status: 'low' },
        { id: 5, name: 'Eletroduto PVC 3/4"', code: 'ELET-34-PVC', quantity: 500, price: 'R$ 12,30/m', status: 'available' },
        { id: 6, name: 'Interruptor Simples Modular', code: 'INT-SIMP-MOD', quantity: 0, price: 'R$ 8,90', status: 'out' }
    ],
    
    employees: [
        { 
            id: 1, 
            name: 'João Carlos Silva', 
            rg: '12.345.678-9', 
            cpf: '123.456.789-00',
            bank: 'Banco do Brasil - Ag. 1234 / CC 56789-0',
            email: 'joao.silva@empresa.com',
            phone: '(44) 99999-1234',
            daysWorked: 22,
            paymentDate: '05/01/2024'
        },
        { 
            id: 2, 
            name: 'Maria Oliveira Santos', 
            rg: '98.765.432-1', 
            cpf: '987.654.321-00',
            bank: 'Itaú - Ag. 5678 / CC 12345-6',
            email: 'maria.santos@empresa.com',
            phone: '(44) 98888-5678',
            daysWorked: 20,
            paymentDate: '05/01/2024'
        },
        { 
            id: 3, 
            name: 'Pedro Henrique Lima', 
            rg: '45.678.901-2', 
            cpf: '456.789.012-00',
            bank: 'Caixa Econômica - Ag. 9012 / CC 34567-8',
            email: 'pedro.lima@empresa.com',
            phone: '(44) 97777-9012',
            daysWorked: 25,
            paymentDate: '05/01/2024'
        }
    ],
    
    projects: [
        {
            id: 1,
            client: 'Residencial Jardim das Flores',
            address: 'Rua das Acácias, 123 - Paranavaí, PR',
            city: 'Paranavaí',
            status: 'approved',
            submissionDate: '10/12/2023',
            approvalDate: '15/12/2023',
            file: 'projeto_jardim_flores.pdf'
        },
        {
            id: 2,
            client: 'Comercial Silva Ltda',
            address: 'Av. Brasil, 1500 - Maringá, PR',
            city: 'Maringá',
            status: 'pending',
            submissionDate: '20/12/2023',
            approvalDate: null,
            file: 'projeto_comercial_silva.pdf'
        },
        {
            id: 3,
            client: 'Indústria Metalúrgica ABC',
            address: 'Rod. PR-323, Km 45 - Cianorte, PR',
            city: 'Cianorte',
            status: 'in_progress',
            submissionDate: '18/12/2023',
            approvalDate: null,
            file: 'projeto_industria_abc.pdf'
        }
    ],
    
    workforce: [
        {
            id: 1,
            city: 'Paranavaí',
            location: 'Residencial Jardim das Flores - Rua das Acácias, 123',
            date: '15/01/2024',
            team: ['João Carlos Silva', 'Pedro Henrique Lima'],
            projectFile: 'projeto_jardim_flores.pdf',
            status: 'scheduled'
        },
        {
            id: 2,
            city: 'Maringá',
            location: 'Comercial Silva Ltda - Av. Brasil, 1500',
            date: '20/01/2024',
            team: ['Maria Oliveira Santos', 'Pedro Henrique Lima'],
            projectFile: 'projeto_comercial_silva.pdf',
            status: 'pending'
        }
    ]
};

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    renderInventory();
    renderPayroll();
    renderProjects();
    renderWorkforce();
    
    // Search functionality
    document.getElementById('search-inventory')?.addEventListener('input', function(e) {
        const term = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#inventory-table tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(term) ? '' : 'none';
        });
    });
});

// Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.remove('hidden');
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(sectionId)) {
            btn.classList.add('active');
        }
    });
    
    // Close sidebar on mobile
    if (window.innerWidth < 1024) {
        document.getElementById('sidebar').classList.add('-translate-x-full');
        document.getElementById('overlay').classList.add('hidden');
    }
    
    // Re-render icons
    setTimeout(() => lucide.createIcons(), 100);
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    
    if (sidebar.classList.contains('-translate-x-full')) {
        sidebar.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }
}

// Render Functions
function renderInventory() {
    const tbody = document.getElementById('inventory-table');
    if (!tbody) return;
    
    tbody.innerHTML = data.inventory.map(item => {
        const statusClass = item.status === 'available' ? 'status-approved' : 
                           item.status === 'low' ? 'status-in-progress' : 'status-pending';
        const statusText = item.status === 'available' ? 'Disponível' : 
                          item.status === 'low' ? 'Baixo Estoque' : 'Sem Estoque';
        
        return `
            <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center shrink-0">
                            <i data-lucide="box" class="w-5 h-5 text-yellow-600"></i>
                        </div>
                        <div>
                            <p class="font-medium text-slate-900">${item.name}</p>
                            <p class="text-xs text-slate-500">Código: ${item.code}</p>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 text-sm text-slate-600 font-mono">${item.code}</td>
                <td class="px-6 py-4 text-center">
                    <span class="inline-flex items-center gap-1 ${item.quantity < 10 ? 'text-red-600 font-semibold' : 'text-slate-700'}">
                        ${item.quantity}
                        ${item.quantity < 10 ? '<i data-lucide="alert-circle" class="w-4 h-4"></i>' : ''}
                    </span>
                </td>
                <td class="px-6 py-4 text-sm font-semibold text-slate-700">${item.price}</td>
                <td class="px-6 py-4 text-center">
                    <span class="status-badge ${statusClass}">${statusText}</span>
                </td>
                <td class="px-6 py-4 text-center">
                    <button class="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-700 transition-colors">
                        <i data-lucide="more-vertical" class="w-5 h-5"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    lucide.createIcons();
}

function renderPayroll() {
    const grid = document.getElementById('payroll-grid');
    if (!grid) return;
    
    grid.innerHTML = data.employees.map(emp => `
        <div class="card p-6 hover-lift">
            <div class="flex items-start justify-between mb-4">
                <div class="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-slate-900 font-bold text-xl shadow-lg">
                    ${emp.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <span class="status-badge status-approved">Ativo</span>
            </div>
            
            <h3 class="font-bold text-lg text-slate-800 mb-4">${emp.name}</h3>
            
            <div class="space-y-3 text-sm">
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="calendar" class="w-4 h-4 text-yellow-500"></i>
                    <span>Trabalhou: <strong>${emp.daysWorked} dias</strong></span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="credit-card" class="w-4 h-4 text-yellow-500"></i>
                    <span>Pagamento: <strong>${emp.paymentDate}</strong></span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="id-card" class="w-4 h-4 text-yellow-500"></i>
                    <span>RG: ${emp.rg}</span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="file-text" class="w-4 h-4 text-yellow-500"></i>
                    <span>CPF: ${emp.cpf}</span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="landmark" class="w-4 h-4 text-yellow-500"></i>
                    <span class="truncate">${emp.bank}</span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="mail" class="w-4 h-4 text-yellow-500"></i>
                    <span class="truncate">${emp.email}</span>
                </div>
                <div class="flex items-center gap-2 text-slate-600">
                    <i data-lucide="phone" class="w-4 h-4 text-yellow-500"></i>
                    <span>${emp.phone}</span>
                </div>
            </div>
            
            <div class="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                <button class="flex-1 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors">
                    Editar
                </button>
                <button class="flex-1 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 rounded-lg text-sm font-medium transition-colors">
                    Detalhes
                </button>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    
    grid.innerHTML = data.projects.map(project => {
        const statusConfig = {
            approved: { class: 'status-approved', text: 'Aprovado', icon: 'check-circle' },
            pending: { class: 'status-pending', text: 'Pendente Copel', icon: 'clock' },
            in_progress: { class: 'status-in-progress', text: 'Em Análise', icon: 'loader' }
        };
        
        const status = statusConfig[project.status];
        
        return `
            <div class="card p-6 hover-lift border-l-4 ${project.status === 'approved' ? 'border-l-green-500' : project.status === 'pending' ? 'border-l-yellow-500' : 'border-l-blue-500'}">
                <div class="flex items-start justify-between mb-4">
                    <div>
                        <h3 class="font-bold text-lg text-slate-800 mb-1">${project.client}</h3>
                        <p class="text-sm text-slate-500 flex items-center gap-1">
                            <i data-lucide="map-pin" class="w-4 h-4"></i>
                            ${project.address}
                        </p>
                    </div>
                    <span class="status-badge ${status.class} flex items-center gap-1">
                        <i data-lucide="${status.icon}" class="w-3 h-3"></i>
                        ${status.text}
                    </span>
                </div>
                
                <div class="grid grid-cols-2 gap-4 mb-4 p-4 bg-slate-50 rounded-xl">
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Cidade</p>
                        <p class="font-semibold text-slate-800">${project.city}</p>
                    </div>
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Data Envio</p>
                        <p class="font-semibold text-slate-800">${project.submissionDate}</p>
                    </div>
                    ${project.approvalDate ? `
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Data Aprovação</p>
                        <p class="font-semibold text-green-600">${project.approvalDate}</p>
                    </div>
                    ` : ''}
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Arquivo</p>
                        <p class="font-semibold text-slate-800 flex items-center gap-1">
                            <i data-lucide="file-text" class="w-4 h-4 text-yellow-500"></i>
                            ${project.file}
                        </p>
                    </div>
                </div>
                
                <div class="flex gap-2">
                    <button class="flex-1 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <i data-lucide="download" class="w-4 h-4"></i>
                        Baixar PDF
                    </button>
                    <button class="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <i data-lucide="external-link" class="w-4 h-4"></i>
                        Ver Copel
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

function renderWorkforce() {
    const list = document.getElementById('workforce-list');
    if (!list) return;
    
    list.innerHTML = data.workforce.map(item => {
        const statusConfig = {
            scheduled: { class: 'bg-green-100 text-green-700', text: 'Agendado' },
            pending: { class: 'bg-yellow-100 text-yellow-700', text: 'Pendente' },
            completed: { class: 'bg-slate-100 text-slate-700', text: 'Concluído' }
        };
        
        const status = statusConfig[item.status];
        
        return `
            <div class="card p-6 hover-lift">
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div class="flex items-start gap-4">
                        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white shadow-lg shrink-0">
                            <i data-lucide="map" class="w-8 h-8"></i>
                        </div>
                        <div>
                            <div class="flex items-center gap-2 mb-1">
                                <h3 class="font-bold text-lg text-slate-800">${item.city}</h3>
                                <span class="px-2 py-1 rounded-lg text-xs font-semibold ${status.class}">${status.text}</span>
                            </div>
                            <p class="text-slate-600 text-sm mb-2">${item.location}</p>
                            <div class="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                                <span class="flex items-center gap-1">
                                    <i data-lucide="calendar" class="w-4 h-4 text-yellow-500"></i>
                                    ${item.date}
                                </span>
                                <span class="flex items-center gap-1">
                                    <i data-lucide="users" class="w-4 h-4 text-yellow-500"></i>
                                    ${item.team.length} técnicos
                                </span>
                                <span class="flex items-center gap-1">
                                    <i data-lucide="paperclip" class="w-4 h-4 text-yellow-500"></i>
                                    ${item.projectFile}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-2 lg:flex-col xl:flex-row">
                        <button class="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
                            <i data-lucide="file-text" class="w-4 h-4"></i>
                            Ver Projeto
                        </button>
                        <button class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
                            <i data-lucide="edit" class="w-4 h-4"></i>
                            Editar
                        </button>
                    </div>
                </div>
                
                <div class="mt-4 pt-4 border-t border-slate-100">
                    <p class="text-xs text-slate-500 mb-2">Equipe designada:</p>
                    <div class="flex flex-wrap gap-2">
                        ${item.team.map(member => `
                            <span class="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm flex items-center gap-1">
                                <i data-lucide="user" class="w-3 h-3"></i>
                                ${member}
                            </span>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

// Modal Functions
function openModal(type) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('modal-content');
    
    const forms = {
        inventory: {
            title: 'Nova Peça/Material',
            fields: [
                { label: 'Nome da Peça', type: 'text', placeholder: 'Ex: Cabo Flexível 10mm' },
                { label: 'Código', type: 'text', placeholder: 'Ex: CF-10MM-PR' },
                { label: 'Quantidade em Estoque', type: 'number', placeholder: '0' },
                { label: 'Orçamento Interno', type: 'text', placeholder: 'Ex: R$ 3,45/m' },
                { label: 'Categoria', type: 'select', options: ['Cabo', 'Disjuntor', 'Tomada', 'Quadro', 'Eletroduto', 'Outros'] }
            ]
        },
        employee: {
            title: 'Novo Funcionário',
            fields: [
                { label: 'Nome Completo', type: 'text', placeholder: 'Nome do funcionário' },
                { label: 'RG', type: 'text', placeholder: '00.000.000-0' },
                { label: 'CPF', type: 'text', placeholder: '000.000.000-00' },
                { label: 'Conta Bancária', type: 'text', placeholder: 'Banco - Agência - Conta' },
                { label: 'E-mail', type: 'email', placeholder: 'email@empresa.com' },
                { label: 'Telefone', type: 'tel', placeholder: '(44) 99999-9999' }
            ]
        },
        project: {
            title: 'Novo Projeto Copel',
            fields: [
                { label: 'Nome do Cliente', type: 'text', placeholder: 'Nome cliente/empresa' },
                { label: 'Endereço Completo', type: 'text', placeholder: 'Rua, número, bairro' },
                { label: 'Cidade', type: 'text', placeholder: 'Ex: Paranavaí' },
                { label: 'Status', type: 'select', options: ['Pendente', 'Em Análise', 'Aprovado'] },
                { label: 'Anexar Projeto (PDF)', type: 'file', accept: '.pdf' }
            ]
        },
        workforce: {
            title: 'Novo Agendamento de Equipe',
            fields: [
                { label: 'Cidade', type: 'text', placeholder: 'Ex: Paranavaí' },
                { label: 'Local do Serviço', type: 'text', placeholder: 'Endereço completo' },
                { label: 'Data de Execução', type: 'date' },
                { label: 'Equipe', type: 'select', options: ['João + Pedro', 'Maria + Pedro', 'João + Maria'], multiple: true },
                { label: 'Projeto Anexado', type: 'file', accept: '.pdf' }
            ]
        }
    };
    
    const form = forms[type];
    title.textContent = form.title;
    
    content.innerHTML = `
        <form id="modal-form" onsubmit="handleSubmit(event, '${type}')" class="space-y-4">
            ${form.fields.map(field => {
                if (field.type === 'select') {
                    return `
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">${field.label}</label>
                            <select ${field.multiple ? 'multiple' : ''} class="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                                ${field.options.map(opt => `<option>${opt}</option>`).join('')}
                            </select>
                        </div>
                    `;
                }
                return `
                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1">${field.label}</label>
                        <input type="${field.type}" 
                               ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}
                               ${field.accept ? `accept="${field.accept}"` : ''}
                               class="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                    </div>
                `;
            }).join('')}
            
            <div class="flex gap-3 pt-4">
                <button type="button" onclick="closeModal()" class="flex-1 px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-colors">
                    Cancelar
                </button>
                <button type="submit" class="flex-1 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 rounded-xl font-medium transition-colors">
                    Salvar
                </button>
            </div>
        </form>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex', 'modal-enter');
    lucide.createIcons();
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handleSubmit(event, type) {
    event.preventDefault();
    closeModal();
    
    // Show success message
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2 animate-bounce';
    toast.innerHTML = '<i data-lucide="check-circle" class="w-5 h-5"></i> Cadastrado com sucesso!';
    document.body.appendChild(toast);
    lucide.createIcons();
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Close modal on outside click
document.getElementById('modal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});
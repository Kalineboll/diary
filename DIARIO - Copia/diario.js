document.addEventListener('DOMContentLoaded', function() {
    const textarea = document.getElementById('textoDiario');
    const btnSalvar = document.getElementById('btnSalvar');
    const listaEntradas = document.getElementById('listaEntradas');
    
    // 🔄 Função para mostrar histórico (igual)
    function atualizarHistorico() {
        listaEntradas.innerHTML = '';
        for (let i = 0; i < localStorage.length; i++) {
            const chave = localStorage.key(i);
            if (chave && chave.includes('-')) {
                const entrada = localStorage.getItem(chave);
                const div = document.createElement('div');
                div.className = 'entrada';
                div.innerHTML = `
                    <div>
                        <strong>📅 ${chave}</strong><br>
                        <small>${entrada.substring(0, 100)}...</small>
                    </div>
                    <button onclick="excluirEntrada('${chave}')" style="background:#ff4757;color:white;border:none;padding:8px 12px;border-radius:50%;cursor:pointer;">✕</button>
                `;
                listaEntradas.appendChild(div);
            }
        }
    }
    
    // 🗑️ Função para excluir (igual)
    window.excluirEntrada = function(data) {
        localStorage.removeItem(data);
        atualizarHistorico();
        alert('Entrada excluída 💔');
    };
    
    // 👉 NOVA: Função para gerar chave com horário
    function gerarChave() {
        const agora = new Date();
        const data = agora.toISOString().split('T')[0]; // 2025-12-27
        const hora = agora.getHours().toString().padStart(2, '0') + 
                    agora.getMinutes().toString().padStart(2, '0'); // 1159
        return `${data}-${hora}`; // 2025-12-27-1159
    }
    
    // 👉 CARREGA o ÚLTIMO salvamento do dia
    function carregarUltimo() {
        const hoje = new Date().toISOString().split('T')[0];
        for (let i = localStorage.length - 1; i >= 0; i--) {
            const chave = localStorage.key(i);
            if (chave && chave.startsWith(hoje)) {
                textarea.value = localStorage.getItem(chave);
                return;
            }
        }
    }
    carregarUltimo();
    
    // 👉 SALVA com horário
    btnSalvar.addEventListener('click', function() {
        const chave = gerarChave();
        const texto = textarea.value;
        if (texto.trim()) {
            localStorage.setItem(chave, texto);
            alert(`✨ Salvo às ${chave.split('-')[2]}h no Diário Godllywood 2026! 💖`);
            atualizarHistorico();
        } else {
            alert('💭 Escreva algo antes de salvar!');
        }
    });
    
    // Auto-save com horário
    setInterval(function() {
        const chave = gerarChave();
        const texto = textarea.value;
        if (texto.trim()) localStorage.setItem(chave, texto);
    }, 30000);
    
    atualizarHistorico();
});

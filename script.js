// MENU MOBILE
function toggleMenu() {
  document.getElementById('mobMenu').classList.toggle('open');
}

// MODAL
function openModal() {
  document.getElementById('modalOrc').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ABRIR MODAL COM SEGMENTO (CORRIGIDO E ATUALIZADO)
function openModalWithSegment(segment) {
  openModal();
  
  setTimeout(() => {
    const pj = document.getElementById('seg-pj') || document.getElementById('segmento-pj') || document.getElementById('seg-topo');
    const pf = document.getElementById('seg-pf') || document.getElementById('segmento-pf');

    // Estrutura HTML idêntica para os dois selects para evitar erros
    const opcoesCorretas = `
      <option value="">Selecione seu segmento</option>
      <option value="Empresa">Empresa — Regularização Completa</option>
      <option value="AFE">AFE — Autorização de Funcionamento</option>
      <option value="AE">AE — Autorização Especial</option>
      <option value="Regularizacao">Regularização Sanitária</option>
      <option value="SNGPC">SNGPC — Gerenciamento de Controlados</option>
      <option value="SNCR">SNCR — Controle de Receituários</option>
      <option value="Farmacia_Popular">Farmácia Popular</option>
      <option value="CBPDA">CBPDA — Boas Práticas de Distribuição</option>
      <option value="CBPF">CBPF — Boas Práticas de Fabricação</option>
      <option value="Gases Medicinais">Gases Medicinais</option>
      <option value="Assessoria Mensal para Drogarias">Assessoria Mensal Para Drogarias</option>
    `;

    // Atualiza o select de PJ se ele existir na tela
    if (pj) {
      pj.innerHTML = opcoesCorretas;
      if (segment) pj.value = segment;
    }
    
    // Atualiza o select de PF se ele existir na tela
    if (pf) {
      pf.innerHTML = opcoesCorretas;
      if (segment) pf.value = segment;
    }
  }, 300);
}

function closeModal() {
  document.getElementById('modalOrc').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOut(e) {
  if (e.target.id === 'modalOrc') {
    closeModal();
  }
}

// SWITCH TAB
function switchTab(type) {
  document.querySelectorAll('.ftab').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.fpanel').forEach(panel => panel.classList.remove('active'));

  if (type === 'pj') {
    document.querySelector('.ftab[onclick*="pj"]').classList.add('active');
    document.getElementById('panel-pj').classList.add('active');
  } else {
    document.querySelector('.ftab[onclick*="pf"]').classList.add('active');
    document.getElementById('panel-pf').classList.add('active');
  }
}

// ENVIAR WHATSAPP - RESOLVIDO ERRO DE VALIDAÇÃO DO SELECIONAR SEGMENTO
function enviarWpp(tipo) {
  let nome = '', documento = '', telefone = '', email = '', segmento = '', solicitacao = '';

  if (tipo === 'pj') {
    const elNome = document.getElementById('contato-pj') || document.getElementById('nome-pj') || document.getElementById('contato');
    const elDoc = document.getElementById('cnpj') || document.getElementById('cnpj-pj') || document.getElementById('documento-pj');
    const elTel = document.getElementById('tel-pj') || document.getElementById('telefone-pj') || document.getElementById('tel');
    const elEmail = document.getElementById('email-pj') || document.getElementById('mail-pj') || document.getElementById('email');
    const elSelect = document.getElementById('seg-pj') || document.getElementById('segmento-pj') || document.getElementById('seg-topo') || document.querySelector('select');
    const elSol = document.getElementById('sol-pj') || document.getElementById('solicitacao-pj') || document.getElementById('sol');

    nome = elNome ? elNome.value.trim() : '';
    documento = elDoc ? elDoc.value.trim() : '';
    telefone = elTel ? elTel.value.trim() : '';
    email = elEmail ? elEmail.value.trim() : '';
    
    if (elSelect && elSelect.selectedIndex >= 0) {
      // Pega o texto visível caso o value HTML esteja em branco ou ausente
      segmento = elSelect.options[elSelect.selectedIndex].text.trim();
    }
    solicitacao = elSol ? elSol.value.trim() : '';
  } else {
    const elNome = document.getElementById('nome-pf') || document.getElementById('contato-pf');
    const elDoc = document.getElementById('cpf') || document.getElementById('cpf-pf');
    const elTel = document.getElementById('tel-pf') || document.getElementById('telefone-pf');
    const elEmail = document.getElementById('email-pf');
    const elSelect = document.getElementById('seg-pf') || document.getElementById('segmento-pf');
    const elSol = document.getElementById('sol-pf') || document.getElementById('solicitacao-pf');

    nome = elNome ? elNome.value.trim() : '';
    documento = elDoc ? elDoc.value.trim() : '';
    telefone = elTel ? elTel.value.trim() : '';
    email = elEmail ? elEmail.value.trim() : '';
    
    if (elSelect && elSelect.selectedIndex >= 0) {
      segmento = elSelect.options[elSelect.selectedIndex].text.trim();
    }
    solicitacao = elSol ? elSol.value.trim() : '';
  }

  // VALIDAÇÃO DE TODOS OS CAMPOS
  if (!nome) {
    alert("❌ Por favor, preencha o campo Nome / Pessoa para Contato.");
    return;
  }
  if (!documento) {
    alert(`❌ Por favor, preencha o campo ${tipo === 'pj' ? 'CNPJ' : 'CPF'}.`);
    return;
  }
  if (!telefone) {
    alert("❌ Por favor, preencha o campo Telefone / Celular (WhatsApp).");
    return;
  }
  if (!email) {
    alert("❌ Por favor, preencha o campo E-mail.");
    return;
  }
  
  // VALIDAÇÃO INTELIGENTE DO SEGMENTO
  if (!segmento || segmento === "" || segmento.toLowerCase().includes("selecione seu segmento")) {
    alert("❌ Por favor, selecione um Segmento.");
    return;
  }
  
  if (!solicitacao) {
    alert("❌ Por favor, preencha o campo Solicitação.");
    return;
  }

  // Envio dos dados para o WhatsApp
  const texto = `📌 *NOVO ORÇAMENTO - US Consultoria Farmacêutica*%0A%0A` +
                `*Nome:* ${nome}%0A` +
                `*${tipo === 'pj' ? 'CNPJ' : 'CPF'}:* ${documento}%0A` +
                `*Telefone:* ${telefone}%0A` +
                `*E-mail:* ${email}%0A` +
                `*Segmento:* ${segmento}%0A%0A` +
                `*Solicitação:* ${solicitacao}`;

  window.open(`https://wa.me/5563992050375?text=${texto}`, '_blank');
  alert("✅ Redirecionando para o WhatsApp...");

  // Limpeza automática dos campos mantendo o formulário aberto
  const idsParaLimpar = [
    'contato-pj', 'cnpj', 'tel-pj', 'email-pj', 'sol-pj', 'seg-pj',
    'nome-pj', 'cnpj-pj', 'telefone-pj', 'mail-pj', 'solicitacao-pj', 'segmento-pj', 'seg-topo', 'contato', 'sol', 'tel', 'email',
    'nome-pf', 'cpf', 'tel-pf', 'email-pf', 'sol-pf', 'seg-pf', 'contato-pf', 'cpf-pf', 'telefone-pf', 'solicitacao-pf'
  ];

  idsParaLimpar.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (el.tagName === 'SELECT') {
        el.selectedIndex = 0; // Volta para o "Selecione"
      } else {
        el.value = ''; // Limpa campos de texto
      }
    }
  });
}

// ANIMAÇÕES
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('section').forEach(section => {
  section.classList.add('fade-up');
  observer.observe(section);
});

// FECHAR MENU
document.querySelectorAll('.mob-menu a').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('mobMenu');
    if (menu) menu.classList.remove('open');
  });
});

// FECHAR COM ESC
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});
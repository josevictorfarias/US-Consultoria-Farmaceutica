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
    const pj = document.getElementById('seg-pj');
    const pf = document.getElementById('seg-pf');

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
      <option value="Venda de Farmácia">Venda de Farmácias</option>
    `;

    // Atualiza o select de PJ se ele existir na tela
    if (pj) {
      pj.innerHTML = opcoesCorretas;
      pj.value = segment;
    }
    
    // Atualiza o select de PF se ele existir na tela
    if (pf) {
      pf.innerHTML = opcoesCorretas;
      pf.value = segment;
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

// ENVIAR WHATSAPP - VALIDAÇÃO TOTAL E LIMPEZA (SEM FECHAR O MODAL)
function enviarWpp(tipo) {
  let nome = '', documento = '', telefone = '', email = '', segmento = '', solicitacao = '';

  if (tipo === 'pj') {
    nome = document.getElementById('contato-pj').value.trim();
    documento = document.getElementById('cnpj').value.trim();
    telefone = document.getElementById('tel-pj').value.trim();
    email = document.getElementById('email-pj').value.trim();
    const select = document.getElementById('seg-pj');
    segmento = select.options[select.selectedIndex].text;
    solicitacao = document.getElementById('sol-pj').value.trim();
  } else {
    nome = document.getElementById('nome-pf').value.trim();
    documento = document.getElementById('cpf').value.trim();
    telefone = document.getElementById('tel-pf').value.trim();
    email = document.getElementById('email-pf').value.trim();
    const select = document.getElementById('seg-pf');
    segmento = select.options[select.selectedIndex].text;
    solicitacao = document.getElementById('sol-pf').value.trim();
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
  if (segmento.includes("Selecione seu segmento") || segmento === "") {
    alert("❌ Por favor, selecione um Segmento.");
    return;
  }
  if (!solicitacao) {
    alert("❌ Por favor, preencha o campo Solicitação.");
    return;
  }

  // Se todos estiverem preenchidos → envia
  const texto = `📌 *NOVO ORÇAMENTO - US Consultoria Farmacêutica*%0A%0A` +
                `*Nome:* ${nome}%0A` +
                `*${tipo === 'pj' ? 'CNPJ' : 'CPF'}:* ${documento}%0A` +
                `*Telefone:* ${telefone}%0A` +
                `*E-mail:* ${email}%0A` +
                `*Segmento:* ${segmento}%0A%0A` +
                `*Solicitação:* ${solicitacao}`;

  // Abre a API do WhatsApp na aba nova
  window.open(`https://wa.me/5563992050375?text=${texto}`, '_blank');
  alert("✅ Redirecionando para o WhatsApp...");

  // ==========================================
  // APENAS LIMPA OS CAMPOS (O MODAL FICA ABERTO)
  // ==========================================
  
  // Limpa a aba de Pessoa Jurídica (PJ)
  if (document.getElementById('contato-pj')) document.getElementById('contato-pj').value = '';
  if (document.getElementById('cnpj'))       document.getElementById('cnpj').value = '';
  if (document.getElementById('tel-pj'))    document.getElementById('tel-pj').value = '';
  if (document.getElementById('email-pj'))  document.getElementById('email-pj').value = '';
  if (document.getElementById('sol-pj'))    document.getElementById('sol-pj').value = '';
  if (document.getElementById('seg-pj'))    document.getElementById('seg-pj').value = '';

  // Limpa a aba de Pessoa Física (PF)
  if (document.getElementById('nome-pf'))   document.getElementById('nome-pf').value = '';
  if (document.getElementById('cpf'))       document.getElementById('cpf').value = '';
  if (document.getElementById('tel-pf'))    document.getElementById('tel-pf').value = '';
  if (document.getElementById('email-pf'))  document.getElementById('email-pf').value = '';
  if (document.getElementById('sol-pf'))    document.getElementById('sol-pf').value = '';
  if (document.getElementById('seg-pf'))    document.getElementById('seg-pf').value = '';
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
    document.getElementById('mobMenu').classList.remove('open');
  });
});

// FECHAR COM ESC
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});
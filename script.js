/* ==================== PAGE NAVIGATION & TRANSITIONS ==================== */

/**
 * Navega para uma página específica com transição suave
 * @param {string} pageId - ID da página a ser exibida
 */
function goToPage(pageId) {
  const pages = document.querySelectorAll('.page');
  const targetPage = document.getElementById(pageId);
  
  if (!targetPage) return;
  
  // Remove a classe active de todas as páginas
  pages.forEach(page => {
    page.classList.remove('active');
  });
  
  // Adiciona a classe active à página de destino
  targetPage.classList.add('active');
  
  // Scroll para o topo
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Reset dos formulários ao voltar para landing
  if (pageId === 'page-landing') {
    const contactForm = document.getElementById('contact-form');
    const questionsForm = document.getElementById('questions-form');
    if (contactForm) contactForm.reset();
    if (questionsForm) questionsForm.reset();
  }
}

/**
 * Scroll suave até o CTA final
 */
function scrollToCTA() {
  const ctaSection = document.getElementById('cta-final');
  if (ctaSection) {
    ctaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==================== REVEAL ON SCROLL (IntersectionObserver) ==================== */

/**
 * Implementa reveal on scroll para elementos com classe 'reveal'
 */
const initRevealOnScroll = () => {
  // Verificar se prefers-reduced-motion está ativo
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!prefersReducedMotion) {
          entry.target.classList.add('visible');
        } else {
          // Se prefers-reduced-motion está ativo, apenas remova opacity sem animação
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar todos os elementos com classe reveal
  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
};

/* ==================== DIAGNOSTIC DATA ==================== */

const diagnostics = {
  0: {
    nivel: "Crítico",
    cor: "#d32f2f",
    descricao: "Sua situação financeira está crítica. Você precisa de ajuda urgente.",
    recomendacoes: [
      "Comece a registrar todos os seus gastos imediatamente",
      "Crie um orçamento básico",
      "Procure orientação profissional com um consultor financeiro",
      "Identifique gastos desnecessários e elimine-os"
    ]
  },
  1: {
    nivel: "Muito Baixo",
    cor: "#f57c00",
    descricao: "Sua situação financeira está muito comprometida. Mudanças urgentes são necessárias.",
    recomendacoes: [
      "Estabeleça um plano de ação imediato",
      "Comece a poupar qualquer quantia, mesmo que pequena",
      "Busque educação financeira básica",
      "Considere aumentar sua renda"
    ]
  },
  2: {
    nivel: "Baixo",
    cor: "#ff9800",
    descricao: "Sua situação financeira precisa de melhorias significativas.",
    recomendacoes: [
      "Melhore seu controle de gastos",
      "Estabeleça metas de poupança",
      "Comece a aprender sobre investimentos básicos",
      "Reduza dívidas se houver"
    ]
  },
  3: {
    nivel: "Moderado",
    cor: "#fbc02d",
    descricao: "Sua situação financeira é moderada. Há espaço para melhorias.",
    recomendacoes: [
      "Continue aumentando sua poupança",
      "Aprofunde conhecimento em investimentos",
      "Defina objetivos financeiros mais claros",
      "Diversifique suas aplicações financeiras"
    ]
  },
  4: {
    nivel: "Bom",
    cor: "#7cb342",
    descricao: "Sua situação financeira é boa! Você está no caminho certo.",
    recomendacoes: [
      "Mantenha sua disciplina financeira",
      "Busque investimentos mais sofisticados",
      "Planeje para objetivos de longo prazo",
      "Considere criar um fundo de emergência robusto"
    ]
  },
  5: {
    nivel: "Excelente",
    cor: "#388e3c",
    descricao: "Parabéns! Sua situação financeira é excelente.",
    recomendacoes: [
      "Continue mantendo sua excelente disciplina",
      "Explore investimentos avançados",
      "Planeje estratégias de multiplicação de patrimônio",
      "Considere orientar outras pessoas sobre finanças"
    ]
  }
};

let currentScore = 0;
let currentDiagnostic = null;
let userContact = {};

/* ==================== SCORE CALCULATION ==================== */

/**
 * Calcula a pontuação total das respostas
 * @returns {number} Pontuação total
 */
function calculateScore() {
  const form = document.getElementById('questions-form');
  if (!form) return 0;
  
  const formData = new FormData(form);
  let totalScore = 0;
  
  for (let [name, value] of formData) {
    totalScore += parseInt(value) || 0;
  }
  
  return totalScore;
}

/**
 * Obtém o nível de diagnóstico baseado na pontuação
 * @param {number} score - Pontuação total
 * @returns {object} Objeto de diagnóstico
 */
function getDiagnosticLevel(score) {
  if (score === 0) return diagnostics[0];
  else if (score <= 2) return diagnostics[1];
  else if (score <= 5) return diagnostics[2];
  else if (score <= 10) return diagnostics[3];
  else if (score <= 15) return diagnostics[4];
  else return diagnostics[5];
}

/* ==================== DIAGNOSTIC DISPLAY ==================== */

/**
 * Exibe o resultado do diagnóstico
 * @param {object} diagnostic - Objeto contendo dados do diagnóstico
 * @param {number} score - Pontuação total
 */
function displayDiagnostic(diagnostic, score) {
  const resultDiv = document.getElementById('diagnostic-result');
  
  currentScore = score;
  // Salva score no localStorage
  localStorage.setItem('diagnosisScore', score);
  userContact = {
    name: document.getElementById('full-name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim()
  };
  
  let recomendacoes = diagnostic.recomendacoes.map(rec => `<li>${rec}</li>`).join('');
  
  resultDiv.innerHTML = `
    <div style="border: 2px solid #490000; padding: 20px; border-radius: 8px; background: rgba(73,0,0,0.02);">
      <h3 style="color: #490000; margin-top: 0; margin-bottom: 15px;">
        Com base nas suas respostas, seu resultado foi:
      </h3>
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
        ${diagnostic.descricao}
      </p>
      <h4 style="color: #490000; margin-top: 20px;">Recomendações:</h4>
      <ul style="line-height: 1.8; padding-left: 20px;">
        ${recomendacoes}
      </ul>
    </div>
  `;
  
  goToPage('page-result');
}

/**
 * Utilitário: Converte hex para RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 0, 0';
}

/* ==================== DETAILED DIAGNOSIS GENERATION ==================== */

/**
 * Gera e exibe o diagnóstico detalhado
 */
function generateDetailedDiagnosis() {
  const detailedDiv = document.getElementById('detailed-diagnosis');
  const score = parseInt(localStorage.getItem('diagnosisScore'), 10);
  const answers = JSON.parse(localStorage.getItem('diagnosisAnswers') || '{}');
  if (isNaN(score)) {
    detailedDiv.innerHTML = '<p>Erro ao carregar diagnóstico.</p>';
    return;
  }
  // Dimensões para gráfico
  const dimensions = [
    { label: 'Organização financeira', key: 'gastos' },
    { label: 'Capacidade de poupança', key: 'poupanca' },
    { label: 'Conhecimento financeiro', key: 'conhecimento' },
    { label: 'Uso de investimentos', key: 'investimento' },
    { label: 'Clareza de objetivos', key: 'objetivos' }
  ];
  let bars = dimensions.map(dim => {
    const val = answers[dim.key] || 0;
    const percent = (val / 4) * 100;
    return `
      <div class="bar-row">
        <div class="bar-label">${dim.label}</div>
        <div class="bar-bg"><div class="bar-fill" style="width:${percent}%;"></div></div>
        <div class="bar-score">${val}/4</div>
      </div>
    `;
  }).join('');
  let pontos = '';
  let problemas = '';
  let solucao = '';
  let ctaMsg = '';
  if (score <= 6) {
    pontos = `<ul class='arrow-list'><li>Falta de controle consistente dos gastos</li><li>Dificuldade ou ausência de poupança mensal</li><li>Baixo domínio de conceitos financeiros básicos</li><li>Ausência de investimentos estruturados</li><li>Objetivos financeiros pouco claros ou inexistentes</li></ul>`;
    problemas = `<ul class='arrow-list'><li>Sensação constante de insegurança financeira</li><li>Dependência de crédito ou decisões impulsivas</li><li>Dificuldade de sair do “modo sobrevivência”</li><li>Estagnação financeira no médio e longo prazo</li></ul>`;
    solucao = 'O foco agora não é investir — é organizar, estruturar e criar previsibilidade. Um planejamento financeiro personalizado permite reorganizar hábitos, alinhar prioridades e construir uma base sólida e realista.';
    ctaMsg = 'Quero organizar minha vida financeira e criar um plano que funcione para mim.';
  } else if (score <= 12) {
    pontos = `<ul class='arrow-list'><li>Controle financeiro parcial ou irregular</li><li>Capacidade de poupar, mas sem padrão definido</li><li>Conhecimento financeiro básico a intermediário</li><li>Início no mundo dos investimentos, ainda limitado</li><li>Objetivos existem, mas sem plano estruturado</li></ul>`;
    problemas = `<ul class='arrow-list'><li>Avançar e retroceder financeiramente</li><li>Sensação de ‘estar tentando, mas sem sair do lugar’</li><li>Decisões desalinhadas com seus objetivos reais</li><li>Perda de oportunidades de crescimento</li></ul>`;
    solucao = 'Este é o momento ideal para um ajuste de rota. Com orientação correta, você transforma esforço em resultado e consolida um planejamento coerente. <br><br><strong>Entre em contato e agende uma reunião conosco para traçarmos um plano de ação.</strong>';
    ctaMsg = 'Quero organizar melhor minhas decisões financeiras e evoluir com estratégia.';
  } else if (score <= 16) {
    pontos = `<ul class='arrow-list'><li>Organização financeira consistente</li><li>Poupança regular</li><li>Conhecimento financeiro intermediário ou bom</li><li>Uso de investimentos adequados</li><li>Objetivos relativamente claros</li></ul>`;
    problemas = `<ul class='arrow-list'><li>Crescimento abaixo do potencial</li><li>Carteira pouco eficiente</li><li>Falta de estratégia clara de longo prazo</li><li>Decisões conservadoras demais ou pouco alinhadas</li></ul>`;
    solucao = 'Agora é hora de refinar a estratégia, melhorar a eficiência dos investimentos e alinhar decisões ao seu projeto de vida. <br><br><strong>Entre em contato e agende uma reunião conosco para traçarmos um plano de ação.</strong>';
    ctaMsg = 'Quero otimizar meus investimentos e crescer com mais estratégia.';
  } else {
    pontos = `<ul class='arrow-list'><li>Organização financeira sólida</li><li>Poupança planejada e consistente</li><li>Alto conhecimento financeiro</li><li>Carteira diversificada</li><li>Objetivos claros com estratégia definida</li></ul>`;
    problemas = `<ul class='arrow-list'><li>Subutilização do potencial patrimonial</li><li>Falta de visão integrada de longo prazo</li><li>Estratégias pouco eficientes para crescimento e proteção</li></ul>`;
    solucao = 'Seu perfil está pronto para estratégias avançadas de crescimento patrimonial, diversificação inteligente e decisões alinhadas ao estilo de vida. <br><br><strong>Entre em contato e agende uma reunião conosco para traçarmos um plano de ação.</strong>';
    ctaMsg = 'Quero estruturar uma estratégia avançada de crescimento patrimonial.';
  }
  const whatsappUrl = `https://wa.me/5586994923731?text=${encodeURIComponent(ctaMsg)}`;
  detailedDiv.innerHTML = `
    <div class="detailed-section" style="border:none; box-shadow:none; background:transparent; padding:0; display:flex; flex-direction:column; align-items:center;">
      <div class="diagnosis-block" style="max-width:700px; width:100%; margin:0 auto;">
        <h3>Visão das dimensões</h3>
        <div class="diagnosis-bars">${bars}</div>
      </div>
      <div class="diagnosis-block" style="max-width:700px; width:100%; margin:0 auto;">
        <h3>Pontos observados</h3>${pontos}
      </div>
      <div class="diagnosis-block" style="max-width:700px; width:100%; margin:0 auto;">
        <h3>Possíveis problemas</h3>${problemas}
      </div>
      <div class="diagnosis-block" style="background:none;box-shadow:none;border:none;padding:0;margin-bottom:0;max-width:700px; width:100%; margin:0 auto; text-align:center;">
        <p style="margin-top:1.2rem; font-size:1.08rem; color:#222;">${solucao}</p>
        <div style="margin:1.5rem 0 1rem 0; font-size:1.12rem; color:#b20000; text-decoration:underline; font-weight:600;">Entre em contato e agende uma reunião conosco para traçarmos um plano de ação</div>
        <a href="${whatsappUrl}" target="_blank" class="btn-action whatsapp" style="margin-top:0.5rem;display:inline-block;">📱 Conversar no WhatsApp</a>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('page-detailed')) {
    generateDetailedDiagnosis();
  }
});

/* ==================== FORM HANDLERS ==================== */

/**
 * Inicializa os event listeners dos formulários
 */
const initFormHandlers = () => {
  // Botão "Ver Diagnóstico Detalhado"
  const detailedBtn = document.querySelector('.see-detailed-btn');
  if (detailedBtn) {
    detailedBtn.addEventListener('click', generateDetailedDiagnosis);
  }
  
  // Formulário de contato
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactFormSubmit);
  }
  
  // Formulário de perguntas
  const questionsForm = document.getElementById('questions-form');
  if (questionsForm) {
    questionsForm.addEventListener('submit', handleQuestionsFormSubmit);
  }
};

/**
 * Handler para envio do formulário de contato
 */
function handleContactFormSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('full-name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  
  // Validar campos obrigatórios
  if (!name) {
    alert('Por favor, preencha o nome completo!');
    document.getElementById('full-name').focus();
    return;
  }
  
  if (!phone) {
    alert('Por favor, preencha o telefone!');
    document.getElementById('phone').focus();
    return;
  }
  
  if (!email) {
    alert('Por favor, preencha o email!');
    document.getElementById('email').focus();
    return;
  }
  
  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Por favor, insira um email válido!');
    document.getElementById('email').focus();
    return;
  }
  
  // Validar consentimento LGPD
  const lgpdConsent = document.getElementById('lgpd-consent').checked;
  if (!lgpdConsent) {
    alert('Por favor, aceite os termos de proteção de dados (LGPD) para continuar!');
    document.getElementById('lgpd-consent').focus();
    return;
  }
  
  // Se passou nas validações, ir para perguntas
  goToPage('page-questions');
}

/**
 * Handler para envio do formulário de perguntas
 */
function handleQuestionsFormSubmit(e) {
  e.preventDefault();
  const questions = ['gastos', 'poupanca', 'conhecimento', 'investimento', 'objetivos'];
  let allAnswered = true;
  let score = 0;
  let answers = {};
  for (let question of questions) {
    const selected = document.querySelector(`input[name="${question}"]:checked`);
    if (!selected) {
      allAnswered = false;
      break;
    }
    score += parseInt(selected.value, 10);
    answers[question] = parseInt(selected.value, 10);
  }
  if (!allAnswered) {
    alert('Por favor, responda todas as perguntas!');
    return;
  }
  localStorage.setItem('diagnosisScore', score);
  localStorage.setItem('diagnosisAnswers', JSON.stringify(answers));
  const diagnostic = getDiagnosticLevel(score);
  displayDiagnostic(diagnostic, score);
}

/* ==================== INITIALIZATION ==================== */

/**
 * Inicializa todas as funcionalidades quando o DOM está pronto
 */
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar reveal on scroll
  initRevealOnScroll();
  
  // Inicializar handlers de formulário
  initFormHandlers();
});

// Adicionar classes reveal aos elementos na landing page
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar reveal on scroll
  initRevealOnScroll();
  
  // Adicionar classe reveal às seções para animação
  const sections = document.querySelectorAll('.storytelling-section, .methodology-cards, .results-list, .quote-section, .final-cta-section');
  sections.forEach(section => {
    section.classList.add('reveal');
  });
  
  // Adicionar classe reveal aos cards
  const methodCards = document.querySelectorAll('.method-card');
  methodCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${index * 0.1}s`;
  });
  
  const resultItems = document.querySelectorAll('.result-item');
  resultItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.transitionDelay = `${index * 0.1}s`;
  });
  
  // Inicializar form handlers
  initFormHandlers();
});

(() => {
  const translations = {
    en: {
      subtitle: 'Computer Engineer · Data Analyst II at CloudWalk',
      bio: 'Computer Engineering graduate from <a href="https://www.insper.edu.br" target="_blank" rel="noopener noreferrer">Insper</a>, working at <a href="https://www.cloudwalk.io" target="_blank" rel="noopener noreferrer">CloudWalk</a> in São Paulo across InfinitePay, JIM (US), and Pierre. My work sits at the intersection of risk modeling, full-stack product engineering, internal automations, and applied AI tooling.',
      capstoneHeading: 'Capstone & Press',
      capstoneTitle: 'Generative AI Agent System for Virtual Shopping',
      capstoneBody: 'Final engineering capstone developed in partnership with NTT DATA’s digital R&D lab, advised by Prof. Luciano Soares. Our team designed and built a generative AI agent system capable of orchestrating and executing user-oriented tasks inside a virtual shopping environment.',
      capstoneNote: 'Featured in <strong>Insper’s 2025 Yearly Report</strong> (<em>Relatório Anual 2025</em>, p. 147) and covered by Insper Engineering press.',
      linkArticlePt: 'Insper Article (PT) ↗',
      linkArticleEn: 'Article (EN) ↗',
      linkReport: '2025 Yearly Report ↗',
      linkAgentCode: 'Code (Agent) ↗',
      linkVirtualEnv: 'Virtual Env ↗',
      experienceHeading: 'Experience',
      exp1Time: '2026 – Present',
      exp1Body: 'Working across CloudWalk’s product suite — InfinitePay, JIM (US), and Pierre — on risk and fraud models, churn analysis, full-stack features for the CDB platform, and internal automations powered by AI-assisted workflows.',
      exp2Body: 'Built SQL analytics, risk and churn investigations, data models, and internal operational automations across InfinitePay products.',
      projectsHeading: 'Selected Projects',
      viajantesMeta: 'TypeScript · Web App',
      projViajantes: 'Personal and collaborative multi-destination travel manager for organizing day-by-day itineraries, flights, hotels, expense splitting, and shared trip permissions.',
      projPrivacy: 'Published browser extension that inspects third-party connections, cookies, local storage, and fingerprinting attempts in real time.',
      linkFirefoxAddon: 'Firefox Add-ons ↗',
      projPhishing: 'Machine learning pipeline built to identify potentially malicious phishing URLs and emails.',
      projLang: 'Custom domain-specific programming language written in C for defining, organizing, and managing tasks and deadlines.',
      projCloud: 'Three-server VPC network connected to DynamoDB and S3, provisioned end-to-end with CloudFormation.',
      projFakeJob: 'Supervised classification model built to detect fraudulent job postings from textual and structural features.',
      stackHeading: 'Focus & Tooling',
      stackDataLabel: 'Data & Risk',
      stackDataVal: 'Python, SQL, Fraud & Churn Modeling, Risk Analytics',
      stackEngLabel: 'Engineering',
      stackEngVal: 'TypeScript, C, Full-Stack Web, AWS, Google Cloud',
      stackAiLabel: 'AI Tooling',
      stackAiVal: 'Antigravity, Claude Code, Codex, Pi, bb, Agentic Workflows',
      nowHeading: 'Now',
      nowBody: 'Spending a lot of time pushing agentic coding workflows with Antigravity (after working extensively with Claude Code, Codex, Pi, and bb), managing personal projects and day-to-day workflows with Grokbot, and iterating on Viajantes on the side.',
      educationHeading: 'Education',
      eduInsperTitle: 'Insper · B.Sc. in Computer Engineering',
      eduInsperDesc: 'São Paulo, Brazil. Former member of Insper Dynamics.',
      eduStPaulsDesc: 'São Paulo, Brazil.',
      location: 'São Paulo, Brazil',
    },
    pt: {
      subtitle: 'Engenheiro de Computação · Data Analyst II na CloudWalk',
      bio: 'Formado em Engenharia de Computação pelo <a href="https://www.insper.edu.br" target="_blank" rel="noopener noreferrer">Insper</a>, atuando na <a href="https://www.cloudwalk.io" target="_blank" rel="noopener noreferrer">CloudWalk</a> em São Paulo nos produtos InfinitePay, JIM (EUA) e Pierre. Trabalho na interseção entre modelagem de risco, desenvolvimento full-stack, automações internas e ferramentas de IA aplicada.',
      capstoneHeading: 'TCC (Capstone) & Imprensa',
      capstoneTitle: 'Sistema de Agentes de IA Generativa para Shopping Virtual',
      capstoneBody: 'Projeto Final de Engenharia desenvolvido em parceria com o laboratório de P&D digital da NTT DATA, sob orientação do Prof. Luciano Soares. Projetamos e construímos um sistema de agentes de IA generativa capaz de orquestrar e executar tarefas orientadas ao usuário dentro de um ambiente de compras virtual.',
      capstoneNote: 'Destaque no <strong>Relatório Anual 2025 do Insper</strong> (p. 147) e matéria publicada pela imprensa de Engenharia do Insper.',
      linkArticlePt: 'Matéria do Insper (PT) ↗',
      linkArticleEn: 'Matéria (EN) ↗',
      linkReport: 'Relatório Anual 2025 ↗',
      linkAgentCode: 'Código (Agente) ↗',
      linkVirtualEnv: 'Ambiente Virtual ↗',
      experienceHeading: 'Experiência',
      exp1Time: '2026 – Atual',
      exp1Body: 'Atuação nos produtos da CloudWalk — InfinitePay, JIM (EUA) e Pierre — em projetos de risco e modelos de fraude, análise de churn, desenvolvimento full-stack na plataforma de CDB e automações internas apoiadas por fluxos de IA.',
      exp2Body: 'Análises em SQL, estudos de risco e churn, modelagem de dados e automações operacionais internas para os produtos da InfinitePay.',
      projectsHeading: 'Projetos Selecionados',
      viajantesMeta: 'TypeScript · Web App',
      projViajantes: 'Gerenciador pessoal e colaborativo de viagens com múltiplos destinos, roteiro dia a dia, voos, hotéis, divisão de gastos e permissões compartilhadas.',
      projPrivacy: 'Extensão publicada para Firefox que inspeciona conexões de terceiros, cookies, armazenamento local e tentativas de fingerprinting em tempo real.',
      linkFirefoxAddon: 'Loja Firefox ↗',
      projPhishing: 'Pipeline de machine learning construído para identificar URLs e e-mails potencialmente maliciosos de phishing.',
      projLang: 'Linguagem de programação própria escrita em C para definir, organizar e gerenciar tarefas e prazos.',
      projCloud: 'Rede VPC com três servidores conectada ao DynamoDB e S3, provisionada de ponta a ponta via CloudFormation.',
      projFakeJob: 'Modelo supervisionado de classificação desenvolvido para detectar vagas de emprego fraudulentas a partir de características textuais e estruturais.',
      stackHeading: 'Foco & Ferramentas',
      stackDataLabel: 'Dados & Risco',
      stackDataVal: 'Python, SQL, Modelos de Fraude e Churn, Análise de Risco',
      stackEngLabel: 'Engenharia',
      stackEngVal: 'TypeScript, C, Full-Stack Web, AWS, Google Cloud',
      stackAiLabel: 'IA & Agentes',
      stackAiVal: 'Antigravity, Claude Code, Codex, Pi, bb, Fluxos Agênticos',
      nowHeading: 'Agora',
      nowBody: 'Focado em aprofundar fluxos de desenvolvimento agêntico com o Antigravity (depois de usar bastante Claude Code, Codex, Pi e bb), organizando projetos pessoais e rotinas com o Grokbot e evoluindo o Viajantes em paralelo.',
      educationHeading: 'Formação',
      eduInsperTitle: 'Insper · Bacharelado em Engenharia de Computação',
      eduInsperDesc: 'São Paulo, Brasil. Ex-membro da Insper Dynamics.',
      eduStPaulsDesc: 'São Paulo, Brasil.',
      location: 'São Paulo, Brasil',
    },
  };

  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = themeBtn ? themeBtn.querySelector('.theme-label') : null;
  const langBtn = document.getElementById('lang-toggle');
  const langLabel = langBtn ? langBtn.querySelector('.lang-label') : null;

  let currentLang = 'en';
  try {
    const savedLang = localStorage.getItem('gustavoeso-lang');
    if (savedLang === 'pt' || savedLang === 'en') currentLang = savedLang;
  } catch (_) {}

  const syncThemeLabel = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (!themeLabel) return;
    if (currentLang === 'pt') {
      themeLabel.textContent = isDark ? 'Claro' : 'Escuro';
    } else {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
  };

  const applyLang = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    if (langLabel) langLabel.textContent = lang === 'pt' ? 'EN' : 'PT';
    syncThemeLabel();
    try {
      localStorage.setItem('gustavoeso-lang', lang);
    } catch (_) {}
  };

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        try {
          localStorage.setItem('gustavoeso-theme', 'light');
        } catch (_) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        try {
          localStorage.setItem('gustavoeso-theme', 'dark');
        } catch (_) {}
      }
      syncThemeLabel();
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(currentLang === 'en' ? 'pt' : 'en');
    });
  }

  applyLang(currentLang);
})();

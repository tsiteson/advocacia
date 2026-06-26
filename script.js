(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const header = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");

  function setHeaderState() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  menuToggle.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  $$(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

  $$(".reveal").forEach((item) => revealObserver.observe(item));

  const caseData = {
    trabalho: {
      title: "Verbas trabalhistas e prazo prescricional",
      text: "Conferimos documentos, calculamos diferen&ccedil;as, avaliamos prova testemunhal e orientamos a melhor rota entre negocia&ccedil;&atilde;o e reclama&ccedil;&atilde;o trabalhista."
    },
    empresa: {
      title: "Conflito societ&aacute;rio com prote&ccedil;&atilde;o patrimonial",
      text: "Mapeamos contrato social, responsabilidades, ativos expostos e alternativas de dissolu&ccedil;&atilde;o, acordo ou medida judicial com menor desgaste operacional."
    },
    familia: {
      title: "Fam&iacute;lia, guarda e patrim&ocirc;nio com previsibilidade",
      text: "Organizamos documentos, urg&ecirc;ncias emocionais e cen&aacute;rios de acordo para proteger filhos, patrim&ocirc;nio e cumprimento de obriga&ccedil;&otilde;es."
    },
    contrato: {
      title: "Contrato rompido sem surpresa processual",
      text: "Avaliamos cl&aacute;usulas, comunica&ccedil;&otilde;es, perdas comprov&aacute;veis e oportunidades de notifica&ccedil;&atilde;o extrajudicial antes de propor a&ccedil;&atilde;o."
    }
  };

  $$(".case-row").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".case-row").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const selected = caseData[button.dataset.case];
      $("#caseTitle").innerHTML = selected.title;
      $("#caseText").innerHTML = selected.text;
    });
  });

  const diagnosticQuestions = [
    { text: "Existe prazo, audi&ecirc;ncia, cobran&ccedil;a ou risco de perda imediata?", yes: "urgent", no: "stable" },
    { text: "H&aacute; uma empresa, empregador ou prestador de servi&ccedil;o no centro do conflito?", yes: "business", no: "personal" },
    { text: "O caso envolve contrato, demiss&atilde;o, pagamento ou cobran&ccedil;a documentada?", yes: "docs", no: "lowdocs" },
    { text: "Existe im&oacute;vel, guarda, pens&atilde;o, heran&ccedil;a ou patrim&ocirc;nio familiar envolvido?", yes: "familyAsset", no: "general" },
    { text: "Voc&ecirc; j&aacute; reuniu mensagens, recibos, contrato ou documentos principais?", yes: "ready", no: "prepare" }
  ];

  let diagIndex = 0;
  let diagAnswers = [];

  function renderDiagnostic() {
    const total = diagnosticQuestions.length;
    const pct = Math.round((diagIndex / total) * 100);
    $("#diagBar").style.width = `${pct}%`;
    $("#diagPct").textContent = `${pct}%`;
    $("#diagStep").textContent = `Pergunta ${Math.min(diagIndex + 1, total)} de ${total}`;
    $("#diagQuestion").innerHTML = diagnosticQuestions[diagIndex].text;
    $("#diagResult").classList.remove("show");
    $("#diagRestart").classList.remove("show");
    $$(".yes-no button").forEach((button) => button.disabled = false);
  }

  function finishDiagnostic() {
    const has = (key) => diagAnswers.includes(key);
    let title = "Direito Civil e an&aacute;lise contratual";
    let text = "O caminho inicial &eacute; organizar documentos, identificar prazos e avaliar se a rota extrajudicial &eacute; suficiente antes de uma a&ccedil;&atilde;o.";

    if (has("urgent") && has("business")) {
      title = "Atendimento priorit&aacute;rio empresarial ou trabalhista";
      text = "Seu caso parece exigir resposta r&aacute;pida, com preserva&ccedil;&atilde;o de provas e avalia&ccedil;&atilde;o de risco financeiro antes de qualquer medida.";
    } else if (has("familyAsset")) {
      title = "Direito de Fam&iacute;lia ou Imobili&aacute;rio";
      text = "A presen&ccedil;a de patrim&ocirc;nio, guarda ou heran&ccedil;a pede uma estrat&eacute;gia cuidadosa, com aten&ccedil;&atilde;o aos documentos e aos impactos pessoais.";
    } else if (has("business")) {
      title = "Direito Empresarial, Trabalhista ou Consumidor";
      text = "Quando h&aacute; empresa envolvida, a an&aacute;lise deve separar responsabilidade, provas, hist&oacute;rico de negocia&ccedil;&atilde;o e melhor canal de resolu&ccedil;&atilde;o.";
    }

    $("#diagBar").style.width = "100%";
    $("#diagPct").textContent = "100%";
    $("#diagStep").textContent = "Resultado";
    $("#diagQuestion").textContent = "Diagn&oacute;stico conclu&iacute;do";
    $("#diagResult").innerHTML = `<strong>${title}</strong><p>${text}</p>`;
    $("#diagResult").classList.add("show");
    $("#diagRestart").classList.add("show");
    $$(".yes-no button").forEach((button) => button.disabled = true);
  }

  $$(".yes-no button").forEach((button) => {
    button.addEventListener("click", () => {
      const question = diagnosticQuestions[diagIndex];
      diagAnswers.push(question[button.dataset.answer]);
      diagIndex += 1;
      if (diagIndex >= diagnosticQuestions.length) finishDiagnostic();
      else renderDiagnostic();
    });
  });

  $("#diagRestart").addEventListener("click", () => {
    diagIndex = 0;
    diagAnswers = [];
    renderDiagnostic();
  });

  renderDiagnostic();

  const simCopy = {
    trabalhista: ["Direito Trabalhista", "Verbas rescis&oacute;rias, horas extras, justa causa, ass&eacute;dio, FGTS e reconhecimento de v&iacute;nculo pedem revis&atilde;o de documentos e aten&ccedil;&atilde;o ao prazo de dois anos ap&oacute;s o fim do contrato."],
    empresarial: ["Direito Empresarial", "Indicado para contratos comerciais, conflitos entre s&oacute;cios, cobran&ccedil;as empresariais e risco patrimonial ligado &agrave; atividade da empresa."],
    familia: ["Direito de Fam&iacute;lia", "Adequado para div&oacute;rcio, guarda, pens&atilde;o, partilha e heran&ccedil;a, com cuidado para reduzir desgaste e preservar direitos."],
    imobiliario: ["Direito Imobili&aacute;rio", "A rota envolve an&aacute;lise de matr&iacute;cula, contrato, posse, loca&ccedil;&atilde;o, inadimpl&ecirc;ncia ou risco de compra e venda."],
    consumidor: ["Direito do Consumidor", "Serve para cobran&ccedil;as indevidas, produto com defeito, servi&ccedil;o n&atilde;o prestado, negativac&atilde;o e pr&aacute;ticas abusivas."],
    civil: ["Direito Civil", "Abrange contratos, d&iacute;vidas, indeniza&ccedil;&otilde;es e conflitos patrimoniais entre pessoas ou empresas fora de rela&ccedil;&otilde;es espec&iacute;ficas."]
  };

  function renderSimulator() {
    const theme = $("#simTheme").value;
    const urgency = Number($("#simUrgency").value);
    const docs = $("#simDocs").checked;
    const [area, desc] = simCopy[theme];
    const pace = urgency >= 4 ? "Prioridade alta: vale falar com advogado antes de novas mensagens ou assinaturas." : urgency <= 2 ? "Prioridade moderada: organize fatos e documentos para uma consulta mais precisa." : "Prioridade m&eacute;dia: a triagem deve confirmar prazos e melhores alternativas.";
    const docsText = docs ? "Como voc&ecirc; j&aacute; tem documentos, a an&aacute;lise tende a ser mais objetiva." : "Antes da consulta, re&uacute;na contratos, prints, recibos, e-mails e protocolos.";
    $("#simOutput").innerHTML = `<strong>${area}</strong>${desc}<br><br>${pace}<br>${docsText}`;
  }

  ["#simTheme", "#simUrgency", "#simDocs"].forEach((selector) => {
    $(selector).addEventListener("input", renderSimulator);
    $(selector).addEventListener("change", renderSimulator);
  });
  renderSimulator();

  const tabData = {
    civil: { image: "https://images.pexels.com/photos/8112199/pexels-photo-8112199.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Civil", text: "Contratos, indeniza&ccedil;&otilde;es, cobran&ccedil;as e conflitos patrimoniais tratados com foco em prova, custo e rota de resolu&ccedil;&atilde;o.", services: ["Contratos e rescis&otilde;es", "Cobran&ccedil;as", "Responsabilidade civil"] },
    trabalhista: { image: "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Trabalhista", text: "Defesa e orienta&ccedil;&atilde;o em verbas rescis&oacute;rias, horas extras, ass&eacute;dio, acordos e reclama&ccedil;&otilde;es trabalhistas.", services: ["Verbas rescis&oacute;rias", "Horas extras", "Acordos e audi&ecirc;ncias"] },
    empresarial: { image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Empresarial", text: "Suporte para sociedades, contratos comerciais, cobran&ccedil;as estrat&eacute;gicas e preven&ccedil;&atilde;o de lit&iacute;gios.", services: ["Contratos comerciais", "Conflitos societ&aacute;rios", "Gest&atilde;o de risco"] },
    familia: { image: "https://images.pexels.com/photos/7876050/pexels-photo-7876050.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Fam&iacute;lia", text: "Atua&ccedil;&atilde;o cuidadosa em div&oacute;rcio, guarda, pens&atilde;o, invent&aacute;rio e partilha, com foco em estabilidade.", services: ["Div&oacute;rcio e guarda", "Pens&atilde;o", "Invent&aacute;rio"] },
    imobiliario: { image: "https://images.pexels.com/photos/8293745/pexels-photo-8293745.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Imobili&aacute;rio", text: "An&aacute;lise de compra, venda, loca&ccedil;&atilde;o, regulariza&ccedil;&atilde;o, posse e riscos documentais em im&oacute;veis.", services: ["Due diligence", "Loca&ccedil;&atilde;o", "Regulariza&ccedil;&atilde;o"] },
    consumidor: { image: "https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=900", title: "Consumidor", text: "Cobran&ccedil;as indevidas, produto com defeito, servi&ccedil;o n&atilde;o prestado, negativac&atilde;o e falhas de atendimento.", services: ["Pr&aacute;ticas abusivas", "Negativa&ccedil;&atilde;o", "Indeniza&ccedil;&otilde;es"] }
  };

  function renderTab(key) {
    const item = tabData[key];
    $("#tabStage").innerHTML = `<div class="tab-image" style="background-image:url('${item.image}')"></div><div class="tab-content"><p class="eyebrow">${item.title}</p><h3>${item.title}</h3><p>${item.text}</p><div class="service-list">${item.services.map((service) => `<span>${service}</span>`).join("")}</div></div>`;
  }

  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".tab").forEach((tab) => {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      renderTab(button.dataset.tab);
    });
  });
  renderTab("civil");

  const faqItems = [
    ["A consulta garante resultado?", "N&atilde;o. A advocacia &eacute; uma atividade de meio, n&atilde;o de promessa de resultado. O escrit&oacute;rio apresenta cen&aacute;rios, riscos e caminhos poss&iacute;veis com transpar&ecirc;ncia."],
    ["Voc&ecirc;s atendem online?", "Sim. O atendimento pode ocorrer por videochamada, com envio seguro de documentos e acompanhamento remoto do caso."],
    ["Como os honor&aacute;rios s&atilde;o definidos?", "Depois da triagem, apresentamos escopo, etapas, valores e condi&ccedil;&otilde;es por escrito, considerando complexidade, urg&ecirc;ncia e previs&atilde;o de atua&ccedil;&atilde;o."],
    ["Meu caso pode ser resolvido sem processo?", "Em muitos cen&aacute;rios, sim. Notifica&ccedil;&otilde;es, negocia&ccedil;&atilde;o, media&ccedil;&atilde;o e acordos podem ser mais r&aacute;pidos e eficientes quando juridicamente adequados."],
    ["Quais documentos devo enviar?", "Contratos, mensagens, recibos, e-mails, protocolos, decis&otilde;es, boletos, comprovantes e uma linha do tempo simples dos fatos ajudam muito na primeira an&aacute;lise."]
  ];

  $("#accordion").innerHTML = faqItems.map(([question, answer], index) => `<article class="acc-item"><button class="acc-trigger" type="button" aria-expanded="false"><span>${question}</span><span>+</span></button><div class="acc-panel"><p>${answer}</p></div></article>`).join("");

  $$(".acc-item").forEach((item) => {
    const trigger = $(".acc-trigger", item);
    const panel = $(".acc-panel", item);
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".acc-item").forEach((other) => {
        other.classList.remove("open");
        $(".acc-panel", other).style.maxHeight = null;
        $(".acc-trigger", other).setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  const form = $("#contactForm");
  const error = $("#formError");
  const success = $("#formSuccess");

  $("#phone").addEventListener("input", (event) => {
    let digits = event.target.value.replace(/\D/g, "").slice(0, 11);
    if (digits.length > 2) digits = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length > 10) digits = `${digits.slice(0, 10)}-${digits.slice(10)}`;
    event.target.value = digits;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.classList.remove("show");
    success.classList.remove("show");

    const name = $("#name").value.trim();
    const phone = $("#phone").value.replace(/\D/g, "");
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();

    if (name.length < 3 || phone.length < 10 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 12) {
      error.textContent = "Preencha nome, WhatsApp, e-mail valido e um resumo com pelo menos 12 caracteres.";
      error.classList.add("show");
      return;
    }

    success.classList.add("show");
    form.reset();
    renderSimulator();
  });
})();


document.addEventListener("DOMContentLoaded", () => {
  const LIVROS = [
    // Antigo Testamento (39 livros)
    { id: "gn", nome: "Gênesis", t: "AT", caps: 50 },
    { id: "ex", nome: "Êxodo", t: "AT", caps: 40 },
    { id: "lv", nome: "Levítico", t: "AT", caps: 27 },
    { id: "nm", nome: "Números", t: "AT", caps: 36 },
    { id: "dt", nome: "Deuteronômio", t: "AT", caps: 34 },
    { id: "js", nome: "Josué", t: "AT", caps: 24 },
    { id: "jz", nome: "Juízes", t: "AT", caps: 21 },
    { id: "rt", nome: "Rute", t: "AT", caps: 4 },
    { id: "1sm", nome: "1 Samuel", t: "AT", caps: 31 },
    { id: "2sm", nome: "2 Samuel", t: "AT", caps: 24 },
    { id: "1rs", nome: "1 Reis", t: "AT", caps: 22 },
    { id: "2rs", nome: "2 Reis", t: "AT", caps: 25 },
    { id: "1cr", nome: "1 Crônicas", t: "AT", caps: 29 },
    { id: "2cr", nome: "2 Crônicas", t: "AT", caps: 36 },
    { id: "ed", nome: "Esdras", t: "AT", caps: 10 },
    { id: "ne", nome: "Neemias", t: "AT", caps: 13 },
    { id: "et", nome: "Ester", t: "AT", caps: 10 },
    { id: "jo", nome: "Jó", t: "AT", caps: 42 },
    { id: "sl", nome: "Salmos", t: "AT", caps: 150 },
    { id: "pv", nome: "Provérbios", t: "AT", caps: 31 },
    { id: "ec", nome: "Eclesiastes", t: "AT", caps: 12 },
    { id: "ct", nome: "Cantares", t: "AT", caps: 8 },
    { id: "is", nome: "Isaías", t: "AT", caps: 66 },
    { id: "jr", nome: "Jeremias", t: "AT", caps: 52 },
    { id: "lm", nome: "Lamentações", t: "AT", caps: 5 },
    { id: "ez", nome: "Ezequiel", t: "AT", caps: 48 },
    { id: "dn", nome: "Daniel", t: "AT", caps: 12 },
    { id: "os", nome: "Oseias", t: "AT", caps: 14 },
    { id: "jl", nome: "Joel", t: "AT", caps: 3 },
    { id: "am", nome: "Amós", t: "AT", caps: 9 },
    { id: "ob", nome: "Obadias", t: "AT", caps: 1 },
    { id: "jn", nome: "Jonas", t: "AT", caps: 4 },
    { id: "mq", nome: "Miqueias", t: "AT", caps: 7 },
    { id: "na", nome: "Naum", t: "AT", caps: 3 },
    { id: "hc", nome: "Habacuque", t: "AT", caps: 3 },
    { id: "sf", nome: "Sofonias", t: "AT", caps: 3 },
    { id: "ag", nome: "Ageu", t: "AT", caps: 2 },
    { id: "zc", nome: "Zacarias", t: "AT", caps: 14 },
    { id: "ml", nome: "Malaquias", t: "AT", caps: 4 },

    // Novo Testamento (27 livros)
    { id: "mt", nome: "Mateus", t: "NT", caps: 28 },
    { id: "mc", nome: "Marcos", t: "NT", caps: 16 },
    { id: "lc", nome: "Lucas", t: "NT", caps: 24 },
    { id: "joao", nome: "João", t: "NT", caps: 21 },
    { id: "at", nome: "Atos", t: "NT", caps: 28 },
    { id: "rm", nome: "Romanos", t: "NT", caps: 16 },
    { id: "1co", nome: "1 Coríntios", t: "NT", caps: 16 },
    { id: "2co", nome: "2 Coríntios", t: "NT", caps: 13 },
    { id: "gl", nome: "Gálatas", t: "NT", caps: 6 },
    { id: "ef", nome: "Efésios", t: "NT", caps: 6 },
    { id: "fp", nome: "Filipenses", t: "NT", caps: 4 },
    { id: "cl", nome: "Colossenses", t: "NT", caps: 4 },
    { id: "1ts", nome: "1 Tessalonicenses", t: "NT", caps: 5 },
    { id: "2ts", nome: "2 Tessalonicenses", t: "NT", caps: 3 },
    { id: "1tm", nome: "1 Timóteo", t: "NT", caps: 6 },
    { id: "2tm", nome: "2 Timóteo", t: "NT", caps: 4 },
    { id: "tt", nome: "Tito", t: "NT", caps: 3 },
    { id: "fm", nome: "Filemom", t: "NT", caps: 1 },
    { id: "hb", nome: "Hebreus", t: "NT", caps: 13 },
    { id: "tg", nome: "Tiago", t: "NT", caps: 5 },
    { id: "1pe", nome: "1 Pedro", t: "NT", caps: 5 },
    { id: "2pe", nome: "2 Pedro", t: "NT", caps: 3 },
    { id: "1jo", nome: "1 João", t: "NT", caps: 5 },
    { id: "2jo", nome: "2 João", t: "NT", caps: 1 },
    { id: "3jo", nome: "3 João", t: "NT", caps: 1 },
    { id: "jd", nome: "Judas", t: "NT", caps: 1 },
    { id: "ap", nome: "Apocalipse", t: "NT", caps: 22 }
  ];

  const TOTAL_CAPS = LIVROS.reduce((soma, l) => soma + l.caps, 0);
  const CIRCUNFERENCIA_ANEL = 2 * Math.PI * 42;

  const PROGRESSO_KEY = "biblia_progresso_v1";
  const AVISO_KEY = "biblia_aviso_fechado_v1";
  const AUTO_VOZ_KEY = "biblia_auto_voz_v1";
  const ESCOLHA_INICIAL_KEY = "biblia_escolha_inicial_v1";
  const AUDIOS_KEY = "biblia_audios_meta_v1";
  const VERSICULO_KEY = "biblia_ultimo_versiculo_v1";
  const TEMA_KEY = "biblia_tema_v1";

  const TEMAS_COR_META = {
    creme: "#faf9f6",
    pessego: "#f4e4d1",
    noturno: "#1e1e1e"
  };

  // Armazenamento seguro
  const memoria = {};
  function lerStorage(chave) {
    try {
      return localStorage.getItem(chave);
    } catch {
      return memoria[chave] ?? null;
    }
  }
  function gravarStorage(chave, valor) {
    try {
      localStorage.setItem(chave, valor);
    } catch {
      memoria[chave] = valor;
    }
  }
  function apagarStorage(chave) {
    try {
      localStorage.removeItem(chave);
    } catch {
      delete memoria[chave];
    }
  }
  function carregarJSON(chave, padrao) {
    try {
      const bruto = lerStorage(chave);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch {
      return padrao;
    }
  }

  // Estado principal
  let lidos = carregarJSON(PROGRESSO_KEY, {});
  let audiosMeta = carregarJSON(AUDIOS_KEY, {});
  let filtroAtual = "TODOS";
  let capVozAtual = { livro: LIVROS[0], cap: 1, chave: "gn:1" };
  let mediaRecorder = null;
  let audioChunks = [];
  let streamAtual = null;
  let urlAudioAtual = null;

  // Estado do seletor em 3 níveis
  let filtroPontoAtual = "TODOS";
  let selecaoTemp = {};
  let livroAbertoPonto = null;
  let capAbertoPonto = null;
  let pontoVersiculoTemp = null;

  // Elementos
  const elMetaThemeColor = document.querySelector('meta[name="theme-color"]');
  const elTemaBtns = document.querySelectorAll(".tema-btn");

  const elViewOnboarding = document.getElementById("view-onboarding");
  const elBtnComecarZero = document.getElementById("btn-comecar-zero");
  const elBtnAbrirPonto = document.getElementById("btn-abrir-ponto-partida");
  const elFormPonto = document.getElementById("form-ponto-partida");
  const elListaPontoLivros = document.getElementById("lista-ponto-livros");
  const elFiltrosPontoBtns = document.querySelectorAll(".filtro-ponto-btn");
  const elResumoPontoAtual = document.getElementById("resumo-ponto-atual");
  const elBtnConfirmarPonto = document.getElementById("btn-confirmar-ponto");
  const elBtnCancelarPonto = document.getElementById("btn-cancelar-ponto");

  const elAvisoBiblia = document.getElementById("aviso-biblia");
  const elBtnFecharAviso = document.getElementById("btn-fechar-aviso");
  const elToggleAviso = document.getElementById("toggle-aviso");
  const elToggleAutoVoz = document.getElementById("toggle-auto-voz");

  const elAnelBarra = document.getElementById("anel-barra");
  const elPercentualProgresso = document.getElementById("percentual-progresso");
  const elTextoProgresso = document.getElementById("texto-progresso");
  const elSubtituloStatus = document.getElementById("subtitulo-status");
  const elOndeParei = document.getElementById("onde-parei");
  const elVersiculoSalvoInfo = document.getElementById("versiculo-salvo-info");
  const elMetaHoje = document.getElementById("meta-hoje");
  const elBtnAjustarAvanco = document.getElementById("btn-ajustar-avanco");
  const elBtnConcluirProximo = document.getElementById("btn-concluir-proximo");
  const elBtnIrLivrosAtalho = document.getElementById("btn-ir-livros-atalho");

  const elFiltrosBtns = document.querySelectorAll(".filtro-btn");
  const elListaLivros = document.getElementById("lista-livros");

  const elTituloVozCap = document.getElementById("titulo-voz-cap");
  const elBtnGravar = document.getElementById("btn-gravar");
  const elBtnParar = document.getElementById("btn-parar");
  const elStatusGravacao = document.getElementById("status-gravacao");
  const elPlayerContainer = document.getElementById("player-container");

  const elBtnAbrirOnboardingAjuste = document.getElementById("btn-abrir-onboarding-ajuste");
  const elBtnResetar = document.getElementById("btn-resetar");

  const elNavBtns = document.querySelectorAll(".nav-btn");
  const elTabViews = document.querySelectorAll(".tab-view");

  function aplicarTema(tema) {
    const validos = ["creme", "pessego", "noturno"];
    const escolhido = validos.includes(tema) ? tema : "creme";
    document.documentElement.setAttribute("data-tema", escolhido);
    if (elMetaThemeColor) {
      elMetaThemeColor.setAttribute("content", TEMAS_COR_META[escolhido]);
    }
    elTemaBtns.forEach((btn) => {
      btn.classList.toggle("ativo", btn.dataset.tema === escolhido);
    });
    gravarStorage(TEMA_KEY, escolhido);
  }

  function chaveCap(livroId, cap) {
    return `${livroId}:${cap}`;
  }

  function siglaLivro(livro) {
    return livro.id.slice(0, 3).toUpperCase();
  }

  function salvarProgresso() {
    gravarStorage(PROGRESSO_KEY, JSON.stringify(lidos));
  }

  function salvarAudiosMeta() {
    gravarStorage(AUDIOS_KEY, JSON.stringify(audiosMeta));
  }

  function encontrarProximoCapitulo() {
    for (const livro of LIVROS) {
      for (let c = 1; c <= livro.caps; c++) {
        if (!lidos[chaveCap(livro.id, c)]) {
          return { livro, cap: c };
        }
      }
    }
    return null;
  }

  function trocarAba(tabId) {
    elTabViews.forEach((v) => v.classList.toggle("ativa", v.id === tabId));
    elNavBtns.forEach((b) => b.classList.toggle("ativo", b.dataset.tab === tabId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // IndexedDB para áudios
  function abrirBancoAudios() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB não suportado."));
        return;
      }
      const req = indexedDB.open("biblia_voz_db", 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("audios")) {
          db.createObjectStore("audios");
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function salvarAudioDB(chave, blob) {
    const db = await abrirBancoAudios();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("audios", "readwrite");
      tx.objectStore("audios").put(blob, chave);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function buscarAudioDB(chave) {
    const db = await abrirBancoAudios();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("audios", "readonly");
      const req = tx.objectStore("audios").get(chave);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function limparAudiosDB() {
    const db = await abrirBancoAudios();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("audios", "readwrite");
      tx.objectStore("audios").clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ===== SELETOR EM 3 NÍVEIS: LIVRO -> CAPÍTULOS -> VERSÍCULO =====
  function atualizarResumoPonto() {
    const totalTemp = Object.values(selecaoTemp).filter(Boolean).length;
    if (pontoVersiculoTemp && pontoVersiculoTemp.verso > 0) {
      elResumoPontoAtual.textContent = `${totalTemp} cap(s) lido(s) • Parou em: ${pontoVersiculoTemp.label}, v. ${pontoVersiculoTemp.verso}`;
    } else if (totalTemp > 0) {
      elResumoPontoAtual.textContent = `${totalTemp} cap(s) marcado(s) como lido(s).`;
    } else {
      elResumoPontoAtual.textContent = "Nenhum capítulo marcado ainda.";
    }
  }

  function abrirSeletorPonto() {
    selecaoTemp = { ...lidos };
    const salvoVerso = carregarJSON(VERSICULO_KEY, null);
    if (salvoVerso) {
      pontoVersiculoTemp = { ...salvoVerso };
      livroAbertoPonto = salvoVerso.livroId || null;
      capAbertoPonto = salvoVerso.cap || null;
    } else {
      pontoVersiculoTemp = null;
      livroAbertoPonto = null;
      capAbertoPonto = null;
    }
    atualizarResumoPonto();
    renderizarSeletorPonto();
    elViewOnboarding.classList.remove("oculto");
    elFormPonto.classList.remove("oculto");
  }

  function renderizarSeletorPonto() {
    elListaPontoLivros.innerHTML = "";
    const livrosFiltrados = LIVROS.filter(
      (l) => filtroPontoAtual === "TODOS" || l.t === filtroPontoAtual
    );

    for (const livro of livrosFiltrados) {
      let lidosNoLivro = 0;
      for (let c = 1; c <= livro.caps; c++) {
        if (selecaoTemp[chaveCap(livro.id, c)]) lidosNoLivro++;
      }
      const completo = lidosNoLivro === livro.caps;
      const livroAberto = livroAbertoPonto === livro.id;

      const card = document.createElement("div");
      card.className = "ponto-livro-card";

      const header = document.createElement("div");
      header.className = "ponto-livro-header";

      const btnExpandir = document.createElement("button");
      btnExpandir.type = "button";
      btnExpandir.className = "ponto-livro-toggle";
      btnExpandir.innerHTML = `
        <span>${livroAberto ? "▾" : "▸"} ${livro.nome}</span>
        <span class="ponto-livro-contagem">${lidosNoLivro}/${livro.caps}</span>
      `;
      btnExpandir.addEventListener("click", () => {
        if (livroAbertoPonto === livro.id) {
          livroAbertoPonto = null;
          capAbertoPonto = null;
        } else {
          livroAbertoPonto = livro.id;
          capAbertoPonto = null;
        }
        renderizarSeletorPonto();
      });

      const btnMarcarTudo = document.createElement("button");
      btnMarcarTudo.type = "button";
      btnMarcarTudo.className = `btn-marcar-livro ${completo ? "completo" : ""}`;
      btnMarcarTudo.textContent = completo ? "Livro lido ✓" : "Marcar livro";
      btnMarcarTudo.addEventListener("click", () => {
        for (let c = 1; c <= livro.caps; c++) {
          const ch = chaveCap(livro.id, c);
          if (completo) delete selecaoTemp[ch];
          else selecaoTemp[ch] = true;
        }
        atualizarResumoPonto();
        renderizarSeletorPonto();
      });

      header.appendChild(btnExpandir);
      header.appendChild(btnMarcarTudo);
      card.appendChild(header);

      const corpo = document.createElement("div");
      corpo.className = `ponto-corpo-livro ${livroAberto ? "aberta" : ""}`;

      if (livroAberto) {
        const grade = document.createElement("div");
        grade.className = "ponto-grade-caps";

        for (let c = 1; c <= livro.caps; c++) {
          const ch = chaveCap(livro.id, c);
          const btnCap = document.createElement("button");
          btnCap.type = "button";
          btnCap.className = "ponto-cap-btn";
          btnCap.textContent = String(c);
          if (selecaoTemp[ch]) btnCap.classList.add("marcado");
          if (capAbertoPonto === c) btnCap.classList.add("selecionado");

          btnCap.addEventListener("click", () => {
            if (capAbertoPonto === c) {
              delete selecaoTemp[ch];
              capAbertoPonto = null;
            } else {
              selecaoTemp[ch] = true;
              capAbertoPonto = c;
            }
            atualizarResumoPonto();
            renderizarSeletorPonto();
          });

          grade.appendChild(btnCap);
        }

        corpo.appendChild(grade);

        if (capAbertoPonto !== null) {
          const cap = capAbertoPonto;
          const ch = chaveCap(livro.id, cap);
          const capLido = Boolean(selecaoTemp[ch]);
          const valorVersoAtual =
            pontoVersiculoTemp && pontoVersiculoTemp.chave === ch
              ? pontoVersiculoTemp.verso
              : 1;

          const painel = document.createElement("div");
          painel.className = "painel-versiculo";

          const topo = document.createElement("div");
          topo.className = "painel-versiculo-topo";
          topo.innerHTML = `<strong>${livro.nome} — Capítulo ${cap}</strong>`;

          const btnFecharCap = document.createElement("button");
          btnFecharCap.type = "button";
          btnFecharCap.className = "btn-x";
          btnFecharCap.textContent = "✕";
          btnFecharCap.addEventListener("click", () => {
            capAbertoPonto = null;
            renderizarSeletorPonto();
          });
          topo.appendChild(btnFecharCap);
          painel.appendChild(topo);

          const acoes = document.createElement("div");
          acoes.className = "painel-versiculo-acoes";

          const btnCapLido = document.createElement("button");
          btnCapLido.type = "button";
          btnCapLido.className = `btn-cap-acao ${capLido ? "ativo" : ""}`;
          btnCapLido.textContent = capLido
            ? `Capítulo ${cap} marcado como lido ✓ (desmarcar)`
            : `Marcar capítulo ${cap} inteiro como lido`;
          btnCapLido.addEventListener("click", () => {
            if (selecaoTemp[ch]) delete selecaoTemp[ch];
            else selecaoTemp[ch] = true;
            atualizarResumoPonto();
            renderizarSeletorPonto();
          });

          const btnAteCap = document.createElement("button");
          btnAteCap.type = "button";
          btnAteCap.className = "btn-cap-acao";
          btnAteCap.textContent = `Marcar de ${livro.nome} 1 até o capítulo ${cap}`;
          btnAteCap.addEventListener("click", () => {
            for (let i = 1; i <= cap; i++) {
              selecaoTemp[chaveCap(livro.id, i)] = true;
            }
            atualizarResumoPonto();
            renderizarSeletorPonto();
          });

          acoes.appendChild(btnCapLido);
          if (cap > 1) acoes.appendChild(btnAteCap);
          painel.appendChild(acoes);

          const versoBox = document.createElement("div");
          versoBox.className = "versiculo-controle";

          const labelVerso = document.createElement("label");
          labelVerso.textContent = `Em qual versículo de ${livro.nome} ${cap} você parou?`;

          const stepper = document.createElement("div");
          stepper.className = "versiculo-stepper";

          const btnMenos = document.createElement("button");
          btnMenos.type = "button";
          btnMenos.className = "btn-step";
          btnMenos.textContent = "−";

          const inputVerso = document.createElement("input");
          inputVerso.type = "number";
          inputVerso.min = "1";
          inputVerso.max = "200";
          inputVerso.value = String(valorVersoAtual);
          inputVerso.className = "input-versiculo";

          const btnMais = document.createElement("button");
          btnMais.type = "button";
          btnMais.className = "btn-step";
          btnMais.textContent = "+";

          btnMenos.addEventListener("click", () => {
            const v = Math.max(1, (parseInt(inputVerso.value, 10) || 1) - 1);
            inputVerso.value = String(v);
          });
          btnMais.addEventListener("click", () => {
            const v = Math.min(200, (parseInt(inputVerso.value, 10) || 1) + 1);
            inputVerso.value = String(v);
          });

          stepper.appendChild(btnMenos);
          stepper.appendChild(inputVerso);
          stepper.appendChild(btnMais);

          const btnSalvarVerso = document.createElement("button");
          btnSalvarVerso.type = "button";
          btnSalvarVerso.className = "btn-cap-acao destaque";
          btnSalvarVerso.textContent = `Marcar até aqui (${livro.nome} ${cap}, versículo)`;
          btnSalvarVerso.addEventListener("click", () => {
            const versoNum = Math.max(1, parseInt(inputVerso.value, 10) || 1);
            for (let i = 1; i < cap; i++) {
              selecaoTemp[chaveCap(livro.id, i)] = true;
            }
            selecaoTemp[ch] = true;
            pontoVersiculoTemp = {
              chave: ch,
              livroId: livro.id,
              cap,
              label: `${livro.nome} — Cap. ${cap}`,
              verso: versoNum
            };
            atualizarResumoPonto();
            renderizarSeletorPonto();
          });

          versoBox.appendChild(labelVerso);
          versoBox.appendChild(stepper);
          versoBox.appendChild(btnSalvarVerso);
          painel.appendChild(versoBox);

          corpo.appendChild(painel);
        }
      }

      card.appendChild(corpo);
      elListaPontoLivros.appendChild(card);
    }
  }

  function atualizarVisibilidadeInicio() {
    const totalLidos = Object.values(lidos).filter(Boolean).length;
    const jaEscolheu = lerStorage(ESCOLHA_INICIAL_KEY) === "1";

    if (totalLidos === 0 && !jaEscolheu) {
      elViewOnboarding.classList.remove("oculto");
    } else {
      elViewOnboarding.classList.add("oculto");
    }
  }

  // Voz
  async function abrirAbaVoz(livro, cap, irParaAba = true) {
    capVozAtual = { livro, cap, chave: chaveCap(livro.id, cap) };
    elTituloVozCap.textContent = `${livro.nome} — Capítulo ${cap}`;
    elStatusGravacao.textContent = "Pronto para gravar.";
    elPlayerContainer.innerHTML = "";

    if (irParaAba) trocarAba("tab-voz");

    try {
      const blob = await buscarAudioDB(capVozAtual.chave);
      if (blob) {
        mostrarPlayerAudio(blob);
        elStatusGravacao.textContent = "Áudio salvo encontrado para este capítulo.";
      }
    } catch {}
  }

  function mostrarPlayerAudio(blob) {
    if (urlAudioAtual) URL.revokeObjectURL(urlAudioAtual);
    urlAudioAtual = URL.createObjectURL(blob);
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = urlAudioAtual;
    elPlayerContainer.innerHTML = "";
    elPlayerContainer.appendChild(audio);
  }

  // Renderização principal
  function renderizar() {
    const totalLidos = Object.values(lidos).filter(Boolean).length;
    const pct = TOTAL_CAPS > 0 ? Math.round((totalLidos / TOTAL_CAPS) * 100) : 0;

    elTextoProgresso.textContent = `${totalLidos} de ${TOTAL_CAPS} caps`;
    elPercentualProgresso.textContent = `${pct}%`;

    const offset = CIRCUNFERENCIA_ANEL - (pct / 100) * CIRCUNFERENCIA_ANEL;
    elAnelBarra.style.strokeDasharray = `${CIRCUNFERENCIA_ANEL}`;
    elAnelBarra.style.strokeDashoffset = `${offset}`;

    const proximo = encontrarProximoCapitulo();
    if (proximo) {
      elOndeParei.textContent = `${proximo.livro.nome} — Capítulo ${proximo.cap}`;
      elSubtituloStatus.textContent = `Faltam ${TOTAL_CAPS - totalLidos} capítulos`;
      const sugestao = Math.min(4, TOTAL_CAPS - totalLidos);
      elMetaHoje.textContent = `Sugestão: ${sugestao} capítulo(s) hoje`;
      elBtnConcluirProximo.disabled = false;
    } else {
      elOndeParei.textContent = "Você concluiu toda a Bíblia!";
      elSubtituloStatus.textContent = "Plano de 1 ano finalizado";
      elMetaHoje.textContent = "Todos os 1.189 capítulos lidos.";
      elBtnConcluirProximo.disabled = true;
    }

    const salvoVerso = carregarJSON(VERSICULO_KEY, null);
    if (salvoVerso && salvoVerso.verso) {
      elVersiculoSalvoInfo.textContent = `Você parou em: ${salvoVerso.label}, versículo ${salvoVerso.verso}`;
      elVersiculoSalvoInfo.classList.remove("oculto");
    } else {
      elVersiculoSalvoInfo.classList.add("oculto");
    }

    elListaLivros.innerHTML = "";
    const livrosFiltrados = LIVROS.filter(
      (l) => filtroAtual === "TODOS" || l.t === filtroAtual
    );

    for (const livro of livrosFiltrados) {
      let lidosNoLivro = 0;
      for (let c = 1; c <= livro.caps; c++) {
        if (lidos[chaveCap(livro.id, c)]) lidosNoLivro++;
      }
      const pctLivro = Math.round((lidosNoLivro / livro.caps) * 100);
      const concluido = lidosNoLivro === livro.caps;

      const details = document.createElement("details");
      details.className = "card-livro";
      if (proximo && proximo.livro.id === livro.id) {
        details.open = true;
      }

      const summary = document.createElement("summary");
      summary.innerHTML = `
        <div class="livro-badge-amarelo ${concluido ? "concluido" : ""}">${siglaLivro(livro)}</div>
        <div class="livro-info">
          <div class="livro-topo-linha">
            <span>${livro.nome}</span>
            <span class="livro-contagem">${lidosNoLivro}/${livro.caps}</span>
          </div>
          <div class="mini-barra-fundo">
            <div class="mini-barra-preenchida" style="width: ${pctLivro}%"></div>
          </div>
        </div>
      `;
      details.appendChild(summary);

      const grade = document.createElement("div");
      grade.className = "grade-caps";

      for (let c = 1; c <= livro.caps; c++) {
        const chave = chaveCap(livro.id, c);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cap-btn";
        btn.textContent = String(c);

        if (lidos[chave]) btn.classList.add("lido");
        if (audiosMeta[chave]) btn.classList.add("tem-audio");

        btn.addEventListener("click", () => {
          if (lidos[chave]) {
            delete lidos[chave];
          } else {
            lidos[chave] = true;
            abrirAbaVoz(livro, c, elToggleAutoVoz.checked);
          }
          salvarProgresso();
          renderizar();
        });

        grade.appendChild(btn);
      }

      details.appendChild(grade);
      elListaLivros.appendChild(details);
    }
  }

  // Eventos
  elTemaBtns.forEach((btn) => {
    btn.addEventListener("click", () => aplicarTema(btn.dataset.tema));
  });

  elNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => trocarAba(btn.dataset.tab));
  });

  elBtnIrLivrosAtalho.addEventListener("click", () => trocarAba("tab-livros"));

  elBtnFecharAviso.addEventListener("click", () => {
    gravarStorage(AVISO_KEY, "1");
    elAvisoBiblia.classList.add("oculto");
    elToggleAviso.checked = false;
  });

  elToggleAviso.addEventListener("change", () => {
    if (elToggleAviso.checked) {
      apagarStorage(AVISO_KEY);
      elAvisoBiblia.classList.remove("oculto");
    } else {
      gravarStorage(AVISO_KEY, "1");
      elAvisoBiblia.classList.add("oculto");
    }
  });

  elToggleAutoVoz.addEventListener("change", () => {
    gravarStorage(AUTO_VOZ_KEY, elToggleAutoVoz.checked ? "1" : "0");
  });

  elBtnComecarZero.addEventListener("click", () => {
    lidos = {};
    salvarProgresso();
    apagarStorage(VERSICULO_KEY);
    gravarStorage(ESCOLHA_INICIAL_KEY, "1");
    elViewOnboarding.classList.add("oculto");
    elFormPonto.classList.add("oculto");
    trocarAba("tab-inicio");
    renderizar();
  });

  elBtnAbrirPonto.addEventListener("click", () => abrirSeletorPonto());
  elBtnAjustarAvanco.addEventListener("click", () => abrirSeletorPonto());
  elBtnAbrirOnboardingAjuste.addEventListener("click", () => abrirSeletorPonto());

  elBtnCancelarPonto.addEventListener("click", () => {
    elFormPonto.classList.add("oculto");
  });

  elFiltrosPontoBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      elFiltrosPontoBtns.forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      filtroPontoAtual = btn.dataset.fp || "TODOS";
      renderizarSeletorPonto();
    });
  });

  elBtnConfirmarPonto.addEventListener("click", () => {
    lidos = { ...selecaoTemp };
    salvarProgresso();

    if (pontoVersiculoTemp && pontoVersiculoTemp.verso > 0) {
      gravarStorage(VERSICULO_KEY, JSON.stringify(pontoVersiculoTemp));
    } else {
      apagarStorage(VERSICULO_KEY);
    }

    gravarStorage(ESCOLHA_INICIAL_KEY, "1");
    elViewOnboarding.classList.add("oculto");
    elFormPonto.classList.add("oculto");
    trocarAba("tab-inicio");
    renderizar();
  });

  elBtnConcluirProximo.addEventListener("click", () => {
    const proximo = encontrarProximoCapitulo();
    if (!proximo) return;

    lidos[chaveCap(proximo.livro.id, proximo.cap)] = true;
    salvarProgresso();
    gravarStorage(ESCOLHA_INICIAL_KEY, "1");
    renderizar();
    abrirAbaVoz(proximo.livro, proximo.cap, elToggleAutoVoz.checked);
  });

  elBtnGravar.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      elStatusGravacao.textContent = "Seu navegador não suporta gravação de áudio.";
      return;
    }
    try {
      streamAtual = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(streamAtual);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = async () => {
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        mostrarPlayerAudio(blob);
        try {
          await salvarAudioDB(capVozAtual.chave, blob);
          audiosMeta[capVozAtual.chave] = true;
          salvarAudiosMeta();
          elStatusGravacao.textContent = "Gravação salva!";
          renderizar();
        } catch {
          elStatusGravacao.textContent = "Áudio gravado (não salvo localmente).";
        }
        if (streamAtual) streamAtual.getTracks().forEach((t) => t.stop());
      };
      mediaRecorder.start();
      elBtnGravar.disabled = true;
      elBtnParar.disabled = false;
      elStatusGravacao.textContent = "Gravando... fale sua reflexão.";
    } catch {
      elStatusGravacao.textContent = "Permissão de microfone negada ou indisponível.";
    }
  });

  elBtnParar.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    elBtnGravar.disabled = false;
    elBtnParar.disabled = true;
  });

  elFiltrosBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      elFiltrosBtns.forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      filtroAtual = btn.dataset.testamento || "TODOS";
      renderizar();
    });
  });

  elBtnResetar.addEventListener("click", async () => {
    if (!confirm("Zerar todo o progresso e apagar os áudios salvos?")) return;
    lidos = {};
    audiosMeta = {};
    apagarStorage(PROGRESSO_KEY);
    apagarStorage(AUDIOS_KEY);
    apagarStorage(ESCOLHA_INICIAL_KEY);
    apagarStorage(VERSICULO_KEY);
    try {
      await limparAudiosDB();
    } catch {}
    atualizarVisibilidadeInicio();
    renderizar();
  });

  // Inicialização
  aplicarTema(lerStorage(TEMA_KEY) || "creme");

  const avisoFechado = lerStorage(AVISO_KEY) === "1";
  elToggleAviso.checked = !avisoFechado;
  if (avisoFechado) elAvisoBiblia.classList.add("oculto");

  const autoVozSalvo = lerStorage(AUTO_VOZ_KEY);
  elToggleAutoVoz.checked = autoVozSalvo !== "0";

  atualizarVisibilidadeInicio();
  renderizar();

  const proxInicial = encontrarProximoCapitulo();
  if (proxInicial) {
    abrirAbaVoz(proxInicial.livro, proxInicial.cap, false);
  }

  // Registro seguro do Service Worker (só em HTTPS ou localhost)
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1")
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
(() => {
  "use strict";

  const grid = document.querySelector("[data-workspace-grid]");
  const title = document.querySelector("[data-page-title]");
  const navItems = Array.from(document.querySelectorAll("[data-view]"));
  const searchForm = document.querySelector("[data-search-form]");
  const searchInput = searchForm?.querySelector('input[name="q"]');

  const iconUpload = '<span class="upload-icon" aria-hidden="true">＋</span>';
  const metric = (label, value = "—", note = "Aguardando conexão com a fonte oficial") =>
    '<div class="metric-card"><span class="metric-label">' + label + '</span><strong>' + value + '</strong><small>' + note + '</small></div>';

  const overview = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Produto em foco</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Comece encontrando uma oportunidade</h2>
        <p class="panel-copy">Acompanhe produtos com sinais de demanda, concorrência e comissão em um só lugar.</p>
        <div class="form-stack">
          <div class="field"><label>Origem dos produtos</label><input value="Shopee — Programa de Afiliados" disabled></div>
          <div class="field"><label>Dados de mercado</label><input value="Aguardando autorização da API" disabled></div>
          <div class="field"><label>Critérios de análise</label><input value="Demanda · Concorrência · Comissão" disabled></div>
        </div>
        <button class="button-primary button-full" type="button" data-go="garimpar">Ir para Garimpar <span aria-hidden="true">↗</span></button>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Área de visualização do produto">
      <div class="panel-header"><p class="panel-kicker">Prévia do produto</p><span class="panel-index">LUMINAR / 001</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">◇</div>
        <div class="visual-copy">
          <h2>Seu próximo produto começa aqui.</h2>
          <p>Quando a integração estiver ativa, os produtos encontrados aparecerão nesta área para análise e seleção.</p>
        </div>
        <div class="visual-actions"><button class="button-secondary" type="button" data-go="garimpar">Explorar produtos</button></div>
        <img class="visual-preview" alt="Prévia do produto selecionado">
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Desempenho da oportunidade</p><span class="status-inline">Sem dados</span></div>
      <div class="panel-body">
        <div class="metrics-stack">
          ${metric("VENDAS NO PERÍODO")}
          ${metric("COMISSÃO POTENCIAL")}
          ${metric("CONCORRÊNCIA DE AFILIADOS")}
        </div>
        <hr class="section-divider">
        <h3 class="subsection-title">Preço & comissão <span>02</span></h3>
        <div class="detail-row"><span>Preço atual</span><strong>Não disponível</strong></div>
        <div class="detail-row"><span>Percentual de comissão</span><strong>Não disponível</strong></div>
        <div class="detail-row"><span>Estimativa por venda</span><strong>Não calculada</strong></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Publicação & SEO <span>03</span></h3>
        <div class="detail-row"><span>Link de afiliado</span><strong>Aguardando API</strong></div>
        <div class="detail-row"><span>Conteúdo promocional</span><strong>Pronto para criar</strong></div>
        <button class="button-secondary button-full" type="button" data-go="imagem">Criar conteúdo <span aria-hidden="true">↗</span></button>
      </div>
    </aside>`;

  const garimpar = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Filtros de busca</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Encontre produtos com potencial</h2>
        <p class="panel-copy">Defina os critérios para organizar a próxima busca assim que a fonte oficial estiver disponível.</p>
        <form class="form-stack" data-filter-form>
          <div class="field"><label for="category-filter">Categoria</label><select id="category-filter"><option>Todas as categorias</option><option>Casa e decoração</option><option>Beleza</option><option>Eletrônicos</option><option>Moda</option><option>Esportes</option></select></div>
          <div class="field"><label for="price-filter">Faixa de preço</label><select id="price-filter"><option>Qualquer valor</option><option>Até R$ 50</option><option>R$ 50 a R$ 150</option><option>R$ 150 a R$ 300</option><option>Acima de R$ 300</option></select></div>
          <div class="field"><label for="sort-filter">Ordenar por</label><select id="sort-filter"><option>Melhores oportunidades</option><option>Maior demanda</option><option>Menor concorrência</option><option>Maior comissão</option></select></div>
          <button class="button-primary button-full" type="submit">Salvar critérios <span aria-hidden="true">↗</span></button>
          <button class="text-action" type="reset" data-clear-filters>Limpar filtros</button>
          <p class="mini-note" data-filter-feedback aria-live="polite">Os filtros serão aplicados quando os dados oficiais forem conectados.</p>
        </form>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Resultados do garimpo">
      <div class="panel-header"><p class="panel-kicker">Oportunidades encontradas</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">⌕</div>
        <div class="visual-copy">
          <h2>A vitrine está sendo preparada.</h2>
          <p>Não há produtos carregados. Assim que a Shopee liberar a API, os resultados serão apresentados com origem, período e horário de atualização.</p>
        </div>
        <div class="visual-actions"><span class="connection-status"><span class="status-dot"></span> Integração pendente</span></div>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Critérios de oportunidade</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Como a Luminar avalia</h2>
        <p class="panel-copy">A classificação só será calculada quando houver dados verificáveis.</p>
        <div class="empty-list">
          <div class="empty-list-row"><span>Demanda</span><strong>Aguardando fonte</strong></div>
          <div class="empty-list-row"><span>Concorrência</span><strong>Não mensurada</strong></div>
          <div class="empty-list-row"><span>Comissão</span><strong>Não disponível</strong></div>
          <div class="empty-list-row"><span>Confiança dos dados</span><strong>Sem avaliação</strong></div>
        </div>
        <hr class="section-divider">
        <h3 class="subsection-title">Atualização dos dados <span>Fonte oficial</span></h3>
        <div class="detail-row"><span>Última coleta</span><strong>Não iniciada</strong></div>
        <div class="detail-row"><span>Próxima coleta</span><strong>Após autorização</strong></div>
      </div>
    </aside>`;

  const imagem = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Origem do conteúdo</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Escolha o produto</h2>
        <p class="panel-copy">Selecione um produto do Garimpar ou envie uma imagem para preparar a criação.</p>
        <div class="form-stack">
          <button class="button-secondary" type="button" data-go="garimpar">Selecionar no Garimpar ↗</button>
          <div class="field">
            <span class="field-label">Enviar imagem do produto</span>
            <label class="upload-box" for="image-upload">
              ${iconUpload}
              <strong>Adicionar imagem</strong>
              <span>PNG ou JPG · arquivo local</span>
              <input id="image-upload" type="file" accept="image/png,image/jpeg,image/webp" data-image-upload>
            </label>
          </div>
          <p class="mini-note">A imagem original será preservada como referência para manter a fidelidade do produto.</p>
        </div>
      </div>
    </aside>

    <section class="visual-panel" data-image-stage aria-label="Prévia da imagem promocional">
      <div class="panel-header"><p class="panel-kicker">Área de criação</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">▧</div>
        <div class="visual-copy">
          <h2>Pré-visualize sua peça.</h2>
          <p>Envie uma imagem para visualizá-la aqui. A geração automática será habilitada após a conexão do provedor.</p>
        </div>
        <img class="visual-preview" alt="Prévia da imagem de produto enviada">
        <div class="visual-actions"><label class="button-secondary" for="image-upload">Enviar imagem</label></div>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Configuração da imagem</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <div class="field"><label for="image-style">Estilo</label><select id="image-style"><option>Fotografia profissional</option><option>Lifestyle</option><option>Produto em ambiente</option><option>Anúncio de loja</option><option>Fundo sofisticado</option></select></div>
        <div class="field" style="margin-top:15px"><label for="image-prompt">Orientação criativa</label><textarea id="image-prompt" placeholder="Descreva o cenário e a composição desejados..."></textarea></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Formato de saída <span>Prévia</span></h3>
        <div class="detail-row"><span>Proporção</span><strong>1:1</strong></div>
        <div class="detail-row"><span>Produto original</span><strong>Preservado</strong></div>
        <button class="button-primary button-full" type="button" disabled title="A geração será habilitada após a conexão do provedor">Gerar imagem <span aria-hidden="true">↗</span></button>
        <p class="mini-note">Provedor de geração ainda não conectado. Nenhuma imagem será gerada nesta prévia.</p>
      </div>
    </aside>`;

  const video = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Origem do conteúdo</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Prepare o produto</h2>
        <p class="panel-copy">Escolha um item do Garimpar ou envie sua imagem para orientar o vídeo.</p>
        <div class="form-stack">
          <button class="button-secondary" type="button" data-go="garimpar">Selecionar no Garimpar ↗</button>
          <div class="field">
            <span class="field-label">Enviar imagem do produto</span>
            <label class="upload-box" for="video-source-upload">
              ${iconUpload}
              <strong>Adicionar imagem</strong>
              <span>PNG ou JPG · arquivo local</span>
              <input id="video-source-upload" type="file" accept="image/png,image/jpeg,image/webp" data-image-upload>
            </label>
          </div>
          <p class="mini-note">O produto deve permanecer fiel à imagem original durante a criação.</p>
        </div>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Prévia do vídeo">
      <div class="panel-header"><p class="panel-kicker">Prévia do vídeo</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="video-frame">
          <img class="visual-preview" alt="Imagem do produto enviada como referência para vídeo"><div class="video-frame-inner"><span class="video-play" aria-hidden="true">▶</span><strong>Seu vídeo aparecerá aqui</strong><small>Formato vertical 9:16</small></div>
        </div>
        <p class="mini-note">A geração e a reprodução estarão disponíveis após a conexão do provedor.</p>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Configuração do vídeo</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <div class="field"><label for="video-style">Estilo</label><select id="video-style"><option>Apresentação do produto</option><option>Unboxing</option><option>Demonstração</option><option>POV</option><option>Vídeo publicitário</option></select></div>
        <div class="field" style="margin-top:14px"><label for="video-script">Roteiro / orientação</label><textarea id="video-script" placeholder="Escreva uma ideia ou deixe o campo para um roteiro sugerido..."></textarea></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Formato de saída <span>Padrão planejado</span></h3>
        <div class="detail-row"><span>Proporção</span><strong>9:16 vertical</strong></div>
        <div class="detail-row"><span>Resolução</span><strong>720p</strong></div>
        <div class="detail-row"><span>Duração</span><strong>8 segundos</strong></div>
        <div class="detail-row"><span>Arquivo</span><strong>MP4</strong></div>
        <button class="button-primary button-full" type="button" disabled title="A geração será habilitada após a conexão do provedor">Gerar vídeo <span aria-hidden="true">↗</span></button>
        <p class="mini-note">Esses parâmetros são os padrões planejados; dependem da disponibilidade do provedor.</p>
      </div>
    </aside>`;

  const screens = {
    overview: { title: "Visão geral", content: overview },
    garimpar: { title: "Garimpar produtos", content: garimpar },
    imagem: { title: "Gerar imagem", content: imagem },
    video: { title: "Gerar vídeo", content: video }
  };

  function setView(view) {
    const screen = screens[view] || screens.overview;
    grid.querySelectorAll("img[data-object-url]").forEach((image) => URL.revokeObjectURL(image.dataset.objectUrl));
    grid.innerHTML = screen.content;
    if (title) title.textContent = screen.title;
    document.title = screen.title + " — Luminar";
    document.body.dataset.view = view;
    navItems.forEach((item) => {
      const active = item.dataset.view === view;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    bindScreenActions();
  }

  function bindScreenActions() {
    grid.querySelectorAll("[data-go]").forEach((button) => {
      button.addEventListener("click", () => setView(button.dataset.go));
    });

    const filters = grid.querySelector("[data-filter-form]");
    if (filters) {
      const storageKey = "luminar:garimpar:filters:v1";
      const fields = {
        category: filters.querySelector("#category-filter"),
        price: filters.querySelector("#price-filter"),
        sort: filters.querySelector("#sort-filter")
      };
      const feedback = filters.querySelector("[data-filter-feedback]");

      try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey) || "null");
        if (saved && typeof saved === "object") {
          Object.entries(fields).forEach(([key, field]) => {
            if (field && typeof saved[key] === "string" &&
                Array.from(field.options).some((option) => option.textContent === saved[key])) {
              field.value = saved[key];
            }
          });
          if (feedback) feedback.textContent = "Seus últimos critérios salvos neste dispositivo foram restaurados.";
        }
      } catch (_) {
        if (feedback) feedback.textContent = "O armazenamento local está indisponível neste navegador.";
      }

      filters.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field ? field.value : ""]));
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(values));
          if (feedback) feedback.textContent = "Critérios salvos neste dispositivo. A busca por produtos será ativada quando a API oficial estiver conectada.";
        } catch (_) {
          if (feedback) feedback.textContent = "Não foi possível salvar neste navegador. Seus critérios continuam selecionados nesta tela.";
        }
      });
      filters.addEventListener("reset", () => {
        try { window.localStorage.removeItem(storageKey); } catch (_) {}
        if (feedback) feedback.textContent = "Filtros limpos e critérios salvos removidos deste dispositivo.";
      });
    }

    grid.querySelectorAll("[data-image-upload]").forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
          input.value = "";
          window.alert("Envie uma imagem PNG, JPG ou WebP.");
          return;
        }
        const stage = grid.querySelector(".visual-panel");
        const preview = stage?.querySelector(".visual-preview");
        if (!stage || !preview) return;
        if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
        const objectUrl = URL.createObjectURL(file);
        preview.src = objectUrl;
        preview.dataset.objectUrl = objectUrl;
        stage.classList.add("has-preview");
      });
    });
  }

  navItems.forEach((item) => item.addEventListener("click", () => setView(item.dataset.view)));

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = String(searchInput?.value || "").trim();
    setView("garimpar");
    const searchFeedback = grid.querySelector("[data-filter-feedback]");
    if (searchFeedback && query) searchFeedback.textContent = 'Busca preparada para "' + query + '". Nenhum produto foi carregado porque a API ainda está pendente.';
    const categorySelect = grid.querySelector("#category-filter");
    if (categorySelect && query) categorySelect.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      searchInput?.focus();
    }
  });

  setView("overview");
})();
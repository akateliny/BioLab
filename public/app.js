const app = document.getElementById('app');
const SAL = { A: 0, B: 5, C: 10 };
const LETRAS = ['A', 'B', 'C', 'D'];
let notaInicial = 0;

// ---------- ajuda ----------
async function api(url, opcoes) {
  const r = await fetch(url, opcoes);
  if (!r.ok) throw new Error('Erro ' + r.status);
  return r.json();
}
const fm = n => n.toFixed(1).replace('.', ',');
const erro = () => { app.innerHTML = '<p class="erro">Não foi possível falar com o servidor. Ele está ligado?</p>'; };

// ---------- página inicial ----------
async function home() {
  try {
    const [proj, conts, exps] = await Promise.all([api('/api/projeto'), api('/api/conteudos'), api('/api/experimentos')]);
    app.innerHTML = `
      <h1>${proj.nome}</h1>
      <p class="sub">${proj.subtitulo}</p>
      <p>${proj.proposta}</p>
      <h2>Conteúdos</h2>
      <div class="grid">${conts.map(c => `<div class="card"><h3>${c.titulo}</h3><p>${c.texto}</p></div>`).join('')}</div>
      <h2>Experimentos</h2>
      <div class="grid">${exps.map(e => `<div class="card"><h3>🧪 ${e.nome}</h3><p>${e.descricao}</p>
        <button class="btn" onclick="intro('${e.id}')">Iniciar experimento</button></div>`).join('')}</div>`;
  } catch (e) { erro(); }
}

// ---------- introdução ----------
async function intro(id) {
  try {
    const e = await api('/api/experimentos/' + id);
    app.innerHTML = `<div class="card"><h2>Experimento: ${e.nome}</h2>
      <h3>Objetivo</h3><p>${e.objetivo}</p>
      <h3>Materiais</h3><ul class="chips">${e.materiais.map(m => `<li>${m}</li>`).join('')}</ul>
      <button class="btn" onclick="quiz('inicial')">Continuar</button></div>`;
  } catch (e) { erro(); }
}

// ---------- quiz (serve para o inicial e o final) ----------
async function quiz(tipo) {
  try {
    const perguntas = await api('/api/quiz/' + tipo);
    const respostas = [];
    let i = 0, escolha = null;
    const mostrar = () => {
      const q = perguntas[i];
      const ultima = i === perguntas.length - 1;
      app.innerHTML = `<div class="card"><h2>Quiz ${tipo}</h2>
        <p class="muted">Pergunta ${i + 1} de ${perguntas.length}</p><h3>${q.pergunta}</h3>
        ${q.opcoes.map((o, n) => `<button class="opt ${escolha === n ? 'sel' : ''}" data-n="${n}"><b>${LETRAS[n]})</b> ${o}</button>`).join('')}
        <button class="btn" id="prox" ${escolha === null ? 'disabled' : ''}>${ultima ? 'Finalizar quiz' : 'Próxima pergunta'}</button></div>`;
      app.querySelectorAll('.opt').forEach(b => b.onclick = () => { escolha = +b.dataset.n; mostrar(); });
      document.getElementById('prox').onclick = async () => {
        respostas.push(escolha); escolha = null;
        if (!ultima) { i++; mostrar(); return; }
        const res = await api(`/api/quiz/${tipo}/corrigir`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ respostas })
        });
        tipo === 'inicial' ? fimInicial(res) : resultado(res);
      };
    };
    mostrar();
  } catch (e) { erro(); }
}

function fimInicial(res) {
  notaInicial = res.acertos;
  app.innerHTML = `<div class="card"><h2>Quiz inicial concluído!</h2>
    <p>Você acertou ${res.acertos} de ${res.total} questões.</p>
    <p class="muted">Você não precisa acertar para fazer o experimento.</p>
    <button class="btn" onclick="laboratorio()">Começar experimento</button></div>`;
}

// ---------- laboratório ----------
function laboratorio() {
  const K = ['A', 'B', 'C'];
  const S = { passo: 1, bq: {}, w0: {}, w1: {}, sim: false };
  K.forEach(k => S.bq[k] = { agua: 0, sal: 0, mist: 0, bat: 0 });
  const todos = campo => K.every(k => S.bq[k][campo]);

  const bequer = k => {
    const b = S.bq[k];
    const escala = S.sim ? { A: 1.15, B: 1.03, C: 0.85 }[k] : 1;
    return `<div class="bk"><div class="glass">
      <div class="agua" style="height:${b.agua ? 70 : 0}%"></div>
      <div class="bat" style="bottom:${b.bat ? '25%' : '-40px'};transform:scale(${escala})"></div></div>
      <b>Béquer ${k}</b><br>${b.sal ? SAL[k] + ' g de sal' : ''}${b.bat ? '' : '<br>🥔'}</div>`;
  };

  const passos = {
    1: () => `<h3>1. Preparar as soluções</h3>${K.map(k => `<div class="row"><b>Béquer ${k} (${SAL[k]} g de sal)</b>
      <button class="btn ghost" data-a="agua" data-k="${k}" ${S.bq[k].agua ? 'disabled' : ''}>Adicionar água</button>
      <button class="btn ghost" data-a="sal" data-k="${k}" ${!S.bq[k].agua || S.bq[k].sal ? 'disabled' : ''}>Adicionar sal</button>
      <button class="btn ghost" data-a="mist" data-k="${k}" ${!S.bq[k].sal || S.bq[k].mist ? 'disabled' : ''}>Misturar</button></div>`).join('')}
      <button class="btn" data-ir="2" ${todos('mist') ? '' : 'disabled'}>Continuar</button>`,
    2: () => `<h3>2. Pesar as amostras</h3><div class="row">${K.map(k => `<button class="btn ghost" data-pesar="inicial" data-k="${k}">Pesar amostra ${k}</button>`).join('')}</div>
      <table><tr><th>Amostra</th><th>Solução</th><th>Massa inicial</th></tr>${K.map(k => `<tr><td>${k}</td><td>${SAL[k]} g de sal</td><td>${S.w0[k] ? fm(S.w0[k]) + ' g' : '—'}</td></tr>`).join('')}</table>
      <button class="btn" data-ir="3" ${K.every(k => S.w0[k]) ? '' : 'disabled'}>Continuar</button>`,
    3: () => `<h3>3. Colocar as batatas</h3><div class="row">${K.map(k => `<button class="btn ghost" data-a="bat" data-k="${k}" ${S.bq[k].bat ? 'disabled' : ''}>Colocar amostra ${k} no béquer ${k}</button>`).join('')}</div>
      ${todos('bat') ? '<p class="ok">Todas as amostras foram colocadas corretamente.</p>' : ''}
      <button class="btn" data-ir="4" ${todos('bat') ? '' : 'disabled'}>Continuar</button>`,
    4: () => `<h3>4. Simulação</h3>${S.sim === 'fim' ? '<p class="ok">Experimento concluído!</p><button class="btn" data-ir="5">Analisar resultados</button>'
      : S.sim ? '<p>Experimento em andamento…</p><div class="barra"><i id="barra"></i></div>'
      : '<p>Experimento pronto!</p><button class="btn" data-sim="1">Iniciar experimento</button>'}`,
    5: () => `<h3>5. Pesagem final</h3><div class="row">${K.map(k => `<button class="btn ghost" data-pesar="final" data-k="${k}">Pesar ${k}</button>`).join('')}</div>
      ${K.filter(k => S.w1[k]).map(k => `<p><b>Amostra ${k}:</b> ${fm(S.w0[k])} g → ${fm(S.w1[k])} g (${S.w1[k] > S.w0[k] ? '+' : '−'}${fm(Math.abs(S.w1[k] - S.w0[k]))} g)</p>`).join('')}
      <button class="btn" data-ir="6" ${K.every(k => S.w1[k]) ? '' : 'disabled'}>Comparar resultados</button>`,
    6: () => `<h3>6. Comparação dos resultados</h3><table><tr><th>Amostra</th><th>Sal</th><th>Inicial</th><th>Final</th><th>Resultado</th></tr>
      ${K.map(k => { const d = S.w1[k] - S.w0[k]; return `<tr><td>${k}</td><td>${SAL[k]} g</td><td>${fm(S.w0[k])} g</td><td>${fm(S.w1[k])} g</td><td>${d > 0.5 ? 'Ganhou água' : d < 0 ? 'Perdeu água' : 'Pequena alteração'}</td></tr>`; }).join('')}</table>
      <p>Pouco sal fora da célula: a água entra. Muito sal: a água sai. Isso é osmose.</p>
      <button class="btn" onclick="quiz('final')">Continuar para o quiz final</button>`
  };

  async function pesar(momento, k) {
    const r = await api(`/api/experimentos/osmose/pesar?sal=${SAL[k]}&momento=${momento}`);
    (momento === 'inicial' ? S.w0 : S.w1)[k] = r.massa;
    desenhar();
  }
  function simular() {
    S.sim = true; desenhar();
    setTimeout(() => { document.getElementById('barra').style.width = '100%'; }, 50);
    setTimeout(() => { S.sim = 'fim'; desenhar(); }, 4100);
  }
  function desenhar() {
    app.innerHTML = `<div class="card"><h2>Bancada virtual</h2><div class="beakers">${K.map(bequer).join('')}</div>${passos[S.passo]()}</div>`;
    app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { S.bq[b.dataset.k][b.dataset.a] = 1; desenhar(); });
    app.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { S.passo = +b.dataset.ir; desenhar(); });
    app.querySelectorAll('[data-pesar]').forEach(b => b.onclick = () => pesar(b.dataset.pesar, b.dataset.k).catch(erro));
    app.querySelectorAll('[data-sim]').forEach(b => b.onclick = simular);
  }
  desenhar();
}

// ---------- resultado final ----------
function resultado(res) {
  const t = res.total;
  app.innerHTML = `<div class="card"><h2>Seu resultado</h2>
    <p>Você concluiu o experimento de Osmose com batata.</p>
    <div class="score"><span>Quiz inicial</span><div class="barra"><i style="width:${notaInicial / t * 100}%;transition:none"></i></div><b>${notaInicial}/${t}</b></div>
    <div class="score"><span>Quiz final</span><div class="barra"><i style="width:${res.acertos / t * 100}%;transition:none"></i></div><b>${res.acertos}/${t}</b></div>
    <h3>Correção do quiz final</h3>
    ${res.detalhes.map(d => `<p><b class="${d.acertou ? 'ok' : 'erro'}">${d.acertou ? 'Acertou' : 'Errou'}</b> — ${d.pergunta}<br><span class="muted">Resposta: ${d.correta}. ${d.explicacao}</span></p>`).join('')}
    <div class="row"><button class="btn" onclick="intro('osmose')">Refazer experimento</button><button class="btn ghost" onclick="home()">Página inicial</button></div></div>`;
}

home();

// Portfólio interativo - lógica da interface
// Os dados vêm do Python (app.py) pela rota /api/dados

const secoes = ["Início", "Sobre", "Experiência", "Habilidades", "Formação", "Contato"];
let dados = null;
let atual = 0;

const palco = document.getElementById("palco");
const menu = document.getElementById("menu");
const barra = document.getElementById("barra");
const contador = document.getElementById("contador");
const btnAnt = document.getElementById("anterior");
const btnProx = document.getElementById("proximo");

const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

/* ---------- renderizadores de cada seção ---------- */
const render = {
  0() {
    return el(`<section class="secao">
      <span class="selo">👋 Olá, seja bem-vindo(a)!</span>
      <h1>Eu sou <em>${dados.nome.split(" ").slice(0, 2).join(" ")}</em></h1>
      <p class="texto-grande">${dados.titulo}</p>
      <div class="grade">${dados.numeros.map(n => `<div class="card numero"><b>${n.valor}</b><span>${n.rotulo}</span></div>`).join("")}</div>
      <div class="acoes">
        <button class="btn btn-pri" data-ir="1">Conhecer minha história →</button>
        <button class="btn btn-sec" data-ir="3">Ver habilidades</button>
      </div>
    </section>`);
  },

  1() {
    return el(`<section class="secao">
      <h2>Sobre mim</h2><p class="sub">Quem eu sou e para onde estou indo</p>
      <div class="card"><h3>Perfil</h3><p class="texto-grande">${dados.sobre}</p></div>
      <div class="espaco"></div>
      <div class="card"><h3>Objetivo profissional</h3><p class="texto-grande">${dados.objetivo}</p></div>
    </section>`);
  },

  2() {
    const s = el(`<section class="secao">
      <h2>Experiência profissional</h2><p class="sub">Clique em um cargo para ver as atividades</p>
      <div class="linha-tempo">
        <div class="lista-cargos"></div>
        <div class="card detalhe"></div>
      </div>
      <button class="btn btn-sec toggle-outras">Mostrar outras experiências ▾</button>
      <div class="outras grade"></div>
    </section>`);

    const lista = s.querySelector(".lista-cargos");
    const det = s.querySelector(".detalhe");

    function mostrar(i) {
      const e = dados.experiencias[i];
      lista.querySelectorAll(".cargo").forEach((b, j) => b.classList.toggle("ativo", i === j));
      det.innerHTML = `<h3>${e.cargo}</h3><p class="empresa">${e.empresa} • ${e.periodo}</p>
        <ul>${e.itens.map((t, k) => `<li style="animation-delay:${k * 70}ms">${t}</li>`).join("")}</ul>
        <div class="tags">${e.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>`;
    }

    dados.experiencias.forEach((e, i) => {
      const b = el(`<button class="cargo"><strong>${e.cargo}</strong><small>${e.empresa}</small><small>${e.periodo}</small></button>`);
      b.addEventListener("click", () => mostrar(i));
      lista.appendChild(b);
    });
    mostrar(0);

    const outras = s.querySelector(".outras");
    outras.innerHTML = dados.outras_experiencias.map(o =>
      `<div class="card"><h3>${o.cargo}</h3><p class="sub" style="margin:2px 0 10px">${o.empresa} • ${o.periodo}</p>
       <ul class="lista-simples">${o.itens.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("");
    const t = s.querySelector(".toggle-outras");
    t.addEventListener("click", () => {
      const aberto = outras.classList.toggle("aberto");
      t.textContent = aberto ? "Ocultar outras experiências ▴" : "Mostrar outras experiências ▾";
    });
    return s;
  },

  3() {
    const cats = Object.keys(dados.habilidades);
    const s = el(`<section class="secao">
      <h2>Habilidades técnicas</h2><p class="sub">Filtre por categoria</p>
      <div class="filtros"></div>
      <div class="card" id="skills"></div>
      <p class="nota">* Níveis de autoavaliação aproximados.</p>
    </section>`);
    const filtros = s.querySelector(".filtros");
    const caixa = s.querySelector("#skills");

    function mostrar(cat) {
      filtros.querySelectorAll("button").forEach(b => b.classList.toggle("ativo", b.dataset.cat === cat));
      const lista = cat === "Todas" ? cats.flatMap(c => dados.habilidades[c]) : dados.habilidades[cat];
      caixa.innerHTML = lista.map(h => `<div class="skill"><div class="skill-top"><span>${h.nome}</span><b>${h.nivel}%</b></div>
        <div class="trilho"><div class="preenche" data-n="${h.nivel}"></div></div></div><div style="height:14px"></div>`).join("");
      requestAnimationFrame(() => requestAnimationFrame(() =>
        caixa.querySelectorAll(".preenche").forEach(p => p.style.width = p.dataset.n + "%")));
    }

    ["Todas", ...cats].forEach(c => {
      const b = el(`<button data-cat="${c}">${c}</button>`);
      b.addEventListener("click", () => mostrar(c));
      filtros.appendChild(b);
    });
    mostrar("Todas");
    return s;
  },

  4() {
    return el(`<section class="secao">
      <h2>Formação e cursos</h2><p class="sub">Aprendizado contínuo</p>
      <div class="grade">${dados.formacao.map(f => `<div class="card formacao"><h3>🎓 ${f.curso}</h3><p>${f.instituicao}</p><p class="status">${f.status}</p></div>`).join("")}</div>
      <div class="espaco"></div>
      <div class="grade">
        <div class="card"><h3>Cursos e certificações</h3><div class="espaco"></div><ul class="lista-simples">${dados.cursos.map(c => `<li>${c}</li>`).join("")}</ul></div>
        <div class="card"><h3>Idiomas</h3><div class="espaco"></div><ul class="lista-simples">${dados.idiomas.map(c => `<li>${c}</li>`).join("")}</ul></div>
      </div>
    </section>`);
  },

  5() {
    const c = dados.contato;
    const s = el(`<section class="secao">
      <h2>Vamos conversar?</h2><p class="sub">Estou aberta a novas oportunidades e projetos de tecnologia</p>
      <div class="grade">
        <div class="card"><a class="contato-item" href="mailto:${c.email}"><div class="ic">✉️</div><div><small>E-mail</small><b>${c.email}</b></div></a>
          <button class="copiar" data-copia="${c.email}">Copiar e-mail</button></div>
        <div class="card"><a class="contato-item" href="tel:+55${c.telefone.replace(/\D/g, "")}"><div class="ic">📞</div><div><small>Telefone</small><b>${c.telefone}</b></div></a>
          <button class="copiar" data-copia="${c.telefone}">Copiar telefone</button></div>
        <div class="card"><div class="contato-item"><div class="ic">📍</div><div><small>Localização</small><b>${c.cidade}</b></div></div></div>
      </div>
      <div class="acoes"><button class="btn btn-pri" data-ir="0">↺ Voltar ao início</button></div>
    </section>`);
    s.querySelectorAll(".copiar").forEach(b => b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copia); b.textContent = "Copiado ✓"; }
      catch { b.textContent = "Não foi possível copiar"; }
      setTimeout(() => b.textContent = "Copiar", 1800);
    }));
    return s;
  },
};

/* ---------- navegação ---------- */
function ir(i) {
  atual = Math.max(0, Math.min(secoes.length - 1, i));
  palco.replaceChildren(render[atual]());
  palco.querySelectorAll("[data-ir]").forEach(b => b.addEventListener("click", () => ir(+b.dataset.ir)));
  menu.querySelectorAll("button").forEach((b, j) => b.classList.toggle("ativo", j === atual));
  barra.style.width = ((atual + 1) / secoes.length * 100) + "%";
  contador.textContent = `${atual + 1} / ${secoes.length}`;
  btnAnt.disabled = atual === 0;
  btnProx.disabled = atual === secoes.length - 1;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

secoes.forEach((nome, i) => {
  const b = el(`<button>${nome}</button>`);
  b.addEventListener("click", () => ir(i));
  menu.appendChild(b);
});
btnAnt.addEventListener("click", () => ir(atual - 1));
btnProx.addEventListener("click", () => ir(atual + 1));
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") ir(atual + 1);
  if (e.key === "ArrowLeft") ir(atual - 1);
});

/* tema claro/escuro */
const temaBtn = document.getElementById("tema");
try { if (localStorage.getItem("tema") === "escuro") document.body.classList.add("escuro"); } catch {}
temaBtn.addEventListener("click", () => {
  const escuro = document.body.classList.toggle("escuro");
  try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch {}
});

/* carrega os dados vindos do Python */
// Tenta o servidor Python; se não existir (hospedagem estática), usa o data.json
fetch("api/dados")
  .then(r => { if (!r.ok) throw new Error(); return r.json(); })
  .catch(() => fetch("data.json").then(r => { if (!r.ok) throw new Error(); return r.json(); }))
  .then(d => { dados = d; ir(0); })
  .catch(() => {
    palco.innerHTML = `<div class="card"><h2>Não foi possível carregar os dados</h2>
      <p class="texto-grande">Não foi possível carregar os dados. Verifique se o arquivo <b>data.json</b> está na mesma pasta
      do index.html (ou execute <b>python app.py</b> e acesse <b>http://localhost:8000</b>).</p></div>`;
  });

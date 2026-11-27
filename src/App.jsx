import { useEffect, useState } from 'react';
import './App.css';

const WHATSAPP = '5500000000000'; // número com DDD, só dígitos
const waLink = (msg = 'Olá, Gabriela! Gostaria de agendar uma consulta.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const PILLARS = [
  { title: 'Sem terrorismo nutricional', text: 'Carboidratos, frutas e o jantar de sábado continuam no prato, nas quantidades certas para você.' },
  { title: 'Avaliação completa', text: 'Leitura dos seus exames de sangue, marcadores inflamatórios e possíveis carências de vitaminas.' },
  { title: 'Comportamento alimentar', text: 'Ferramentas práticas para lidar com ansiedade, estresse e compulsão na hora de comer.' },
];

// Os pratos do "cardápio" seguem a ordem do dia
const MENU = [
  { time: 'Café da manhã', title: 'Fim de semana com variedade', text: 'Brunch reforçado sem sair do planejamento.', img: '/img/brunch.webp', alt: 'Mesa de café da manhã com torradas, frutas e granola' },
  { time: 'Lanche', title: 'Prático para o trabalho', text: 'Fibras e gorduras boas que seguram a fome até o almoço.', img: '/img/granola.webp', alt: 'Tigela de granola com frutas' },
  { time: 'Almoço', title: 'Comida de família', text: 'Arroz, feijão, proteína e salada, do jeito do dia a dia.', img: '/img/prato.webp', alt: 'Prato com hambúrguer caseiro, trigo sarraceno e salada' },
  { time: 'Jantar', title: 'Leve e fresco', text: 'Ingredientes que ajudam na digestão e no descanso.', img: '/img/salada.webp', alt: 'Salada com abacate, tomate e sementes' },
];

const STEPS = [
  { title: 'Consulta inicial', text: 'Uma hora de conversa sobre seus hábitos, horários, histórico de saúde e objetivos.' },
  { title: 'Plano sob medida', text: 'Cardápio flexível e receitas práticas, entregues no aplicativo.' },
  { title: 'Suporte no WhatsApp', text: 'Dúvidas sobre rótulos, trocas de alimentos e comida fora de casa.' },
  { title: 'Retornos', text: 'Reavaliação, ajustes no plano e acompanhamento da sua evolução.' },
];

const QUOTES = [
  { text: 'Eu achava impossível mudar a alimentação sem sofrer. Hoje como de tudo, com mais confiança.', who: 'Carolina', age: '41 anos' },
  { text: 'O plano se encaixou na minha rotina corrida. Me sinto mais disposta e menos ansiosa com a comida.', who: 'Juliana', age: '35 anos' },
  { text: 'Aprendi a comer sem medo e sem culpa. Pela primeira vez não senti que estava de dieta.', who: 'Mariana', age: '28 anos' },
];

const FAQ = [
  { q: 'A consulta online funciona tão bem quanto a presencial?', a: 'Sim. Tem a mesma duração e cuidado, com cardápio digital, lista de compras e suporte pelo WhatsApp.' },
  { q: 'Vou ter que cortar carboidratos ou doces?', a: 'Não. Os alimentos de que você gosta entram no plano, nas quantidades que fazem sentido para você manter a constância.' },
  { q: 'Dá para pedir reembolso ao plano de saúde?', a: 'As consultas são particulares, com emissão de nota fiscal para você solicitar o reembolso ao seu convênio.' },
];

const WaIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3.5C9.1 3.5 3.5 9 3.5 15.8c0 2.4.7 4.6 1.9 6.5L3.6 28.5l6.4-1.7a12.6 12.6 0 0 0 6 1.5c6.9 0 12.5-5.5 12.5-12.3S22.9 3.5 16 3.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M12.2 9.8c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.9c.2.3 2.6 4.1 6.4 5.6 3.2 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.7-.4l-2.6-1.3c-.3-.1-.6-.2-.9.2l-1.2 1.5c-.2.3-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.7l.6-.7c.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7l-1.2-2.9Z" fill="currentColor" />
  </svg>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const close = () => setMenu(false);

  return (
    <>
      <header className={`top ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap top-row">
          <a href="#inicio" className="brand" onClick={close}>
            Gabriela Ribeiro<span>Nutricionista, CRN-3</span>
          </a>
          <nav className={`nav ${menu ? 'is-open' : ''}`} aria-label="Menu principal">
            <a href="#metodo" onClick={close}>Método</a>
            <a href="#cardapio" onClick={close}>Cardápio</a>
            <a href="#como-funciona" onClick={close}>Como funciona</a>
            <a href="#sobre" onClick={close}>Sobre</a>
            <a href="#duvidas" onClick={close}>Dúvidas</a>
            <a href={waLink()} className="btn btn-green nav-cta" target="_blank" rel="noopener noreferrer" onClick={close}>Agendar consulta</a>
          </nav>
          <button className="menu-btn" type="button" aria-expanded={menu} aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu((m) => !m)}>
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1>Comida de verdade, no ritmo da sua rotina.</h1>
              <p className="lead">
                Sem dietas restritivas e sem efeito sanfona. Um plano alimentar feito para a sua rotina,
                a sua saúde e o que você gosta de comer.
              </p>
              <div className="hero-actions">
                <a href={waLink()} className="btn btn-green" target="_blank" rel="noopener noreferrer">
                  <WaIcon /> Agendar consulta
                </a>
                <span className="hero-note">Online ou presencial</span>
              </div>
            </div>
            <figure className="hero-photo">
              <img src="/img/gabriela-cozinha.webp" alt="Nutricionista Gabriela Ribeiro na cozinha, com frutas e legumes sobre a mesa" width="1600" height="1092" fetchPriority="high" />
            </figure>
          </div>
        </section>

        <section className="method" id="metodo">
          <div className="wrap method-grid">
            <figure className="method-photo">
              <img src="/img/vegetais.webp" alt="Legumes, frutas, grãos e fita métrica ao lado de uma balança" width="1400" height="933" loading="lazy" />
            </figure>
            <div>
              <h2 className="h2">Cuidar da saúde como um todo</h2>
              <p className="sub">Você não precisa passar fome nem abrir mão da vida social.</p>
              <ul className="pillars">
                {PILLARS.map((p) => (
                  <li key={p.title}>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="menu" id="cardapio">
          <div className="wrap">
            <div className="menu-head">
              <h2 className="h2">Um dia no seu cardápio</h2>
              <p className="sub">Pratos saborosos e fáceis, montados com o que você compra na feira e no mercado.</p>
            </div>
            <ol className="menu-grid">
              {MENU.map((m) => (
                <li key={m.time}>
                  <img src={m.img} alt={m.alt} width="900" height="1125" loading="lazy" />
                  <span className="menu-time">{m.time}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="steps" id="como-funciona">
          <div className="wrap">
            <h2 className="h2">Como funciona o acompanhamento</h2>
            <ol className="steps-list">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="quotes">
          <div className="wrap">
            <h2 className="h2">O que dizem as pacientes</h2>
            <div className="quotes-grid">
              {QUOTES.map((q) => (
                <figure key={q.who}>
                  <blockquote>{q.text}</blockquote>
                  <figcaption>
                    <span className="initial" aria-hidden="true">{q.who[0]}</span>
                    <span><strong>{q.who}</strong>{q.age}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="about" id="sobre">
          <div className="wrap about-grid">
            <div className="about-text">
              <h2 className="h2">Prazer, Gabriela.</h2>
              <p>
                Sou nutricionista clínica e ajudo pessoas a construírem uma relação tranquila e prazerosa com a comida,
                sem restrições severas.
              </p>
              <p>
                Meu consultório é um espaço sem julgamentos. Meu trabalho é encontrar a estratégia que funciona na sua rotina
                real, respeitando suas preferências e sua cultura.
              </p>
              <ul className="checks">
                <li>Emagrecimento saudável</li>
                <li>Suplementação quando necessária</li>
                <li>Plano alimentar no aplicativo</li>
                <li>Suporte contínuo pelo WhatsApp</li>
              </ul>
              <a href={waLink()} className="btn btn-green" target="_blank" rel="noopener noreferrer">
                <WaIcon /> Agendar com a Gabriela
              </a>
            </div>
            <figure className="about-photo">
              <img src="/img/bowl-maos.webp" alt="Mãos segurando uma tigela com legumes, grão-de-bico e folhas" width="1200" height="1199" loading="lazy" />
            </figure>
          </div>
        </section>

        <section className="faq" id="duvidas">
          <div className="wrap faq-grid">
            <h2 className="h2">Dúvidas frequentes</h2>
            <div className="faq-list">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="wrap">
            <div className="closing-inner">
            <h2>Vamos montar o seu plano?</h2>
            <p>Agende sua primeira avaliação e comece uma mudança que cabe na sua vida.</p>
            <a href={waLink()} className="btn btn-light" target="_blank" rel="noopener noreferrer">
              <WaIcon /> Agendar pelo WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-row">
          <span>© {new Date().getFullYear()} Gabriela Ribeiro, nutricionista clínica e comportamental. CRN-3 ativo.</span>
        </div>
      </footer>

      <a href={waLink()} className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Gabriela no WhatsApp">
        <WaIcon size={28} />
      </a>
    </>
  );
}

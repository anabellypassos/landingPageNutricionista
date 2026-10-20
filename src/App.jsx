import React, { useState } from 'react';
import './App.css';

// Ícones vetoriais SVG limpos e minimalistas
const Icons = {
  WhatsApp: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="currentColor" strokeWidth="0">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.83a8.216 8.216 0 0 1-5.82 2.41h-.01c-1.45 0-2.88-.39-4.13-1.12l-.3-.18-3.07.81.82-2.99-.19-.31a8.23 8.23 0 0 1-1.26-4.45c0-4.54 3.7-8.24 8.24-8.24zm4.56 11.66c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.56.13-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
    </svg>
  ),
  Ruler: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.3 8.7 8.7 21.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15.3 2.7c1-1 2.5-1 3.4 0l2.6 2.6c1 1 1 2.5 0 3.4Z"/>
      <path d="m14.5 3.5 2 2"/>
      <path d="m11.5 6.5 3 3"/>
      <path d="m8.5 9.5 2 2"/>
      <path d="m5.5 12.5 3 3"/>
    </svg>
  ),
  CalendarCheck: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
      <line x1="16" x2="16" y1="2" y2="6"/>
      <line x1="8" x2="8" y1="2" y2="6"/>
      <line x1="3" x2="21" y1="10" y2="10"/>
      <path d="m9 16 2 2 4-4"/>
    </svg>
  ),
  ClipboardList: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
      <path d="M12 11h4"/>
      <path d="M12 16h4"/>
      <path d="M8 11h.01"/>
      <path d="M8 16h.01"/>
    </svg>
  ),
  MessageCircle: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    </svg>
  ),
  Scale: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
      <path d="M7 21h10"/>
      <path d="M12 3v18"/>
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
    </svg>
  ),
  Apple: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/>
      <path d="M10 2c1 .5 2 2 2 5"/>
    </svg>
  ),
  Activity: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  ),
  HeartHand: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#1b4332" stroke="#1b4332">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl = "https://wa.me/5500000000000?text=Ol%C3%A1%20Nutricionista%20Gabriela!%20Gostaria%20de%20agendar%20uma%20consulta.";

  return (
    <div className="landing-wrapper">

      {/* ================= HEADER / NAVEGAÇÃO ================= */}
      <header className="header">
        <div className="container">
          <div className="nav-container">
            <a href="#" className="logo-brand">
              <span className="logo-title">Gabriela Ribeiro</span>
              <span className="logo-tag">Nutricionista</span>
            </a>

            <nav className="nav-links">
              <a href="#metodo">O Método</a>
              <a href="#alimentacao">Cardápio Real</a>
              <a href="#como-funciona">Metodologia</a>
              <a href="#depoimentos">Depoimentos</a>
              <a href="#sobre">Sobre Mim</a>
              <a href="#faq">Dúvidas</a>
            </nav>

            <div className="nav-btn-box">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-header">
                Agendar Consulta
              </a>
            </div>

            <button 
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* MENU MOBILE CORRIGIDO (SEM LINKS AZUIS) */}
          {mobileMenuOpen && (
            <div className="mobile-nav">
              <a href="#metodo" onClick={() => setMobileMenuOpen(false)}>O Método</a>
              <a href="#alimentacao" onClick={() => setMobileMenuOpen(false)}>Cardápio Real</a>
              <a href="#como-funciona" onClick={() => setMobileMenuOpen(false)}>Metodologia</a>
              <a href="#depoimentos" onClick={() => setMobileMenuOpen(false)}>Depoimentos</a>
              <a href="#sobre" onClick={() => setMobileMenuOpen(false)}>Sobre Mim</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>Dúvidas</a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-cta-primary text-center">
                <Icons.WhatsApp />
                <span>Agendar no WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </header>

      {/* ================= HERO COM BACKGROUND ================= */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge-tag">Nutrição Clínica & Reeducação Alimentar</span>
            
            <h1 className="hero-title">
              Emagreça de forma definitiva comendo comida <span>de verdade</span>.
            </h1>
            
            <p className="hero-desc">
              Pare de sofrer com dietas restritivas e o efeito sanfona. Tenha um plano alimentar
              personalizado, desenhado para a sua rotina, sua saúde e suas preferências.
            </p>

            <div className="hero-actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-cta-primary">
                <Icons.WhatsApp />
                <span>Quero Transformar Minha Saúde</span>
              </a>
              <span className="cta-subtext">Atendimento Online e Presencial</span>
            </div>

            {/* ESTATÍSTICAS HERO (CORRIGIDAS PARA NÃO QUEBRAR O CRN-3) */}
            <div className="hero-stats">
              <div className="stat-item">
                <h3>+1.200</h3>
                <p>Vidas transformadas</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Personalizado</p>
              </div>
              <div className="stat-item stat-crn">
                <h3>CRN-3</h3>
                <p>Atuação Registrada</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PILARES DO MÉTODO ================= */}
      <section id="metodo" className="section-features">
        <div className="container">
          <div className="features-grid">
            
            <div className="features-img-wrapper">
              <img 
                src="/balanca-vegetais.jpg" 
                alt="Alimentos saudáveis frescos, fita métrica e balança para acompanhamento nutricional" 
              />
              <div className="features-img-caption">
                "O emagrecimento duradouro não vem de cortar nutrientes, mas de saber dosá-los com consciência."
              </div>
            </div>

            <div className="features-text">
              <span className="section-label">Abordagem Individual</span>
              <h2 className="section-title">
                Um tratamento focado na sua saúde como um todo
              </h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Você não precisa passar fome ou abrir mão da vida social para alcançar o corpo que deseja.
              </p>

              <div className="features-list">
                <div className="feature-box">
                  <div className="feature-icon"><Icons.Apple /></div>
                  <div>
                    <h4>Sem Terrorismo Nutricional</h4>
                    <p>Aprenda a comer carboidratos, frutas e jantares especiais com equilíbrio e prazer.</p>
                  </div>
                </div>

                <div className="feature-box">
                  <div className="feature-icon"><Icons.Activity /></div>
                  <div>
                    <h4>Avaliação Bioquímica Completa</h4>
                    <p>Investigação de exames de sangue, marcadores inflamatórios e carências vitamínicas.</p>
                  </div>
                </div>

                <div className="feature-box">
                  <div className="feature-icon"><Icons.HeartHand /></div>
                  <div>
                    <h4>Foco Comportamental</h4>
                    <p>Ferramentas práticas para controlar a ansiedade alimentar, o estresse e a compulsão.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= GALERIA DE REFEIÇÕES ================= */}
      <section id="alimentacao" className="section-meals">
        <div className="container">
          
          <div className="meals-header text-center">
            <span className="section-label">Vida Real</span>
            <h2 className="section-title">O que você vai encontrar no seu plano</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Pratos saborosos, acessíveis e fáceis de preparar, montados com o que você compra na feira e no mercado.
            </p>
          </div>

          <div className="meals-grid">
            <div className="meal-card">
              <div className="meal-img-box">
                <img src="/bowl-granola.png" alt="Tigela com granola e frutas" />
              </div>
              <div className="meal-content">
                <span className="meal-tag">Lanches & Snacks</span>
                <h3 className="meal-title">Opções Práticas Para o Trabalho</h3>
                <p className="meal-desc">Combinações de fibras e gorduras boas que prolongam a saciedade ao longo do dia.</p>
              </div>
            </div>

            <div className="meal-card">
              <div className="meal-img-box">
                <img src="/brunch-mesa.png" alt="Mesa de café da manhã balanceada" />
              </div>
              <div className="meal-content">
                <span className="meal-tag">Café da Manhã</span>
                <h3 className="meal-title">Variedade no Fim de Semana</h3>
                <p className="meal-desc">Como curtir brunches e cafés da manhã reforçados sem sair do planejamento.</p>
              </div>
            </div>

            <div className="meal-card">
              <div className="meal-img-box">
                <img src="/salada-avocado.png" alt="Salada com abacate e quinoa" />
              </div>
              <div className="meal-content">
                <span className="meal-tag">Nutrição Funcional</span>
                <h3 className="meal-title">Pratos Anti-inflamatórios</h3>
                <p className="meal-desc">Ingredientes frescos que auxiliam na digestão, desinchaço e energia física.</p>
              </div>
            </div>

            <div className="meal-card">
              <div className="meal-img-box">
                <img src="/prato-equilibrado.png" alt="Prato principal com trigo sarraceno e proteínas" />
              </div>
              <div className="meal-content">
                <span className="meal-tag">Almoço & Jantar</span>
                <h3 className="meal-title">Comida de Família e Afeto</h3>
                <p className="meal-desc">Arroz, feijão, carnes e saladas: o básico do dia a dia feito de forma nutritiva.</p>
              </div>
            </div>

            <div className="meal-card span-2">
              <div className="meal-img-box">
                <img src="/buddha-bowl.jpg" alt="Tigela saudável nas mãos" />
              </div>
              <div className="meal-content">
                <span className="meal-tag">Mindful Eating</span>
                <h3 className="meal-title">Coma com Atenção Plena</h3>
                <p className="meal-desc">
                  Reconecte-se com sua fome e saciedade biológica. Aprenda a ouvir seu corpo
                  e encontre paz em cada refeição do seu dia.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= METODOLOGIA COM DETALHE DE FITA MÉTRICA ================= */}
      <section id="como-funciona" className="section-steps">
        <div className="container">
          
          <div className="text-center steps-header">
            <div className="tape-badge">
              <Icons.Ruler />
              <span>METODOLOGIA CLÍNICA</span>
            </div>
            <h2 className="section-title">Como funciona o seu acompanhamento?</h2>
            <p className="steps-subtitle">
              Um passo a passo estruturado para medir sua evolução real, sem frustrações e com acompanhamento constante.
            </p>
          </div>

          <div className="measuring-tape-track" aria-hidden="true">
            <div className="tape-ribbon">
              <span>58</span>
              <span>59</span>
              <span>60</span>
              <span>61</span>
              <span>62</span>
              <span>63</span>
              <span>64</span>
              <span>65</span>
              <span>66</span>
              <span>67</span>
              <span>68</span>
              <span>69</span>
              <span>70</span>
            </div>
          </div>

          <div className="steps-grid">
            <div className="step-box">
              <div className="step-badge-tape">01</div>
              <div className="step-icon-box">
                <Icons.CalendarCheck />
              </div>
              <h4>Consulta Inicial</h4>
              <p>Conversamos por 1 hora para entender seus hábitos, horários, histórico de saúde e objetivos.</p>
            </div>

            <div className="step-box">
              <div className="step-badge-tape">02</div>
              <div className="step-icon-box">
                <Icons.ClipboardList />
              </div>
              <h4>Plano Sob Medida</h4>
              <p>Elaboração de um cardápio flexível, com receitas práticas entregues diretamente no aplicativo.</p>
            </div>

            <div className="step-box">
              <div className="step-badge-tape">03</div>
              <div className="step-icon-box">
                <Icons.MessageCircle />
              </div>
              <h4>Suporte WhatsApp</h4>
              <p>Canal aberto para tirar dúvidas sobre rótulos de compras, trocas de alimentos e saídas sociais.</p>
            </div>

            <div className="step-box">
              <div className="step-badge-tape">04</div>
              <div className="step-icon-box">
                <Icons.Scale />
              </div>
              <h4>Consultas de Retorno</h4>
              <p>Reavaliação de medidas e composição corporal, comemoração das vitórias e novos ajustes.</p>
            </div>
          </div>

        </div>
      </section>
      {/* ================= SEÇÃO ANTES E DEPOIS / TRANSFORMAÇÕES ================= */}
     {/* ================= SEÇÃO RESULTADOS (100% CLEAN - SEM EMOJIS) ================= */}
      <section id="transformacoes" className="section-results">
        <div className="container">
          
          <div className="text-center results-header">
            <span className="section-label">Transformações Reais</span>
            <h2 className="section-title">Resultados que vão além da balança</h2>
            <p className="results-subtitle">
              Menos inchaço, mais definição muscular e autoestima recuperada. Cada corpo responde no seu tempo, com respeito e constância.
            </p>
          </div>

          <div className="results-grid">
            
            {/* Caso 1: Abdômen */}
            <div className="result-card">
              <div className="result-img-wrapper">
                <span className="badge-before-after">Antes & Depois</span>
                <img 
                  src="/antes-depois-1.jpg" 
                  alt="Antes e depois com redução de gordura abdominal e desinchaço" 
                />
              </div>
              <div className="result-card-info">
                <div className="result-metric-tag">-8 kg de gordura</div>
                <h3 className="result-case-title">Redução de Gordura Abdominal</h3>
                <p className="result-desc">
                  Reeducação alimentar com foco em modular a microbiota intestinal, eliminando a retenção de líquidos e o inchaço constante.
                </p>
                <div className="result-timeline">
                  <span>Tempo de acompanhamento: 90 dias</span>
                </div>
              </div>
            </div>

            {/* Caso 2: Emagrecimento Global */}
            <div className="result-card">
              <div className="result-img-wrapper">
                <span className="badge-before-after">Antes & Depois</span>
                <img 
                  src="/antes-depois-2.jpg" 
                  alt="Antes e depois de paciente com peso ideal e definição" 
                />
              </div>
              <div className="result-card-info">
                <div className="result-metric-tag">-14 kg eliminados</div>
                <h3 className="result-case-title">Emagrecimento com Definição</h3>
                <p className="result-desc">
                  Plano nutricional ajustado para treinos, preservando massa magra e reduzindo medidas sem passar fome ou cortar carboidratos.
                </p>
                <div className="result-timeline">
                  <span>Tempo de acompanhamento: 5 meses</span>
                </div>
              </div>
            </div>

            {/* Caso 3: Reeducação e Cintura */}
            <div className="result-card">
              <div className="result-img-wrapper">
                <span className="badge-before-after">Antes & Depois</span>
                <img 
                  src="/antes-depois-3.jpg" 
                  alt="Evolução física de paciente com reeducação alimentar prática" 
                />
              </div>
              <div className="result-card-info">
                <div className="result-metric-tag">-9 kg e mais cintura</div>
                <h3 className="result-case-title">Fim do Efeito Sanfona</h3>
                <p className="result-desc">
                  Construção de hábitos sustentáveis para rotina de trabalho intensa, com marmitas práticas e controle da ansiedade alimentar.
                </p>
                <div className="result-timeline">
                  <span>Tempo de acompanhamento: 4 meses</span>
                </div>
              </div>
            </div>

          </div>

          {/* Botão limpo sem emoji */}
          <div className="results-cta text-center">
            <p className="disclaimer-text">
              *Resultados individuais podem variar conforme o metabolismo, histórico clínico e adesão ao plano de cada paciente.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-cta-primary">
              <span>Quero Iniciar Minha Transformação</span>
              <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* ================= NOVA SEÇÃO: DEPOIMENTOS DAS PACIENTES ================= */}
      <section id="depoimentos" className="section-testimonials">
        <div className="container">
          <div className="testimonials-box">
            
            <div className="testimonials-header">
              <h2 className="testimonials-title">
                O que as minhas pacientes dizem sobre <span className="highlight-green">meu atendimento?</span>
              </h2>
              <p className="testimonials-subtitle">
                Aqui estão algumas histórias reais de mulheres que escolheram cuidar de si mesmas com mais leveza.
              </p>
            </div>

            <div className="testimonials-grid">
              
              {/* Card 1 */}
              <div className="testimonial-card">
                <div className="stars-row">
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                </div>
                <p className="testimonial-quote">
                  "Eu achava impossível emagrecer sem sofrer. Estou 7kg mais leve e muito mais confiante."
                </p>
                <div className="testimonial-author">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80" 
                    alt="Foto da paciente Carolina" 
                    className="author-avatar" 
                  />
                  <div>
                    <h4 className="author-name">Carolina</h4>
                    <p className="author-age">41 anos</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="testimonial-card">
                <div className="stars-row">
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                </div>
                <p className="testimonial-quote">
                  "O plano realmente se encaixou na minha rotina corrida. Hoje me sinto mais saudável e menos ansiosa com alimentação."
                </p>
                <div className="testimonial-author">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" 
                    alt="Foto da paciente Juliana" 
                    className="author-avatar" 
                  />
                  <div>
                    <h4 className="author-name">Juliana</h4>
                    <p className="author-age">35 anos</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="testimonial-card">
                <div className="stars-row">
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                  <Icons.Star />
                </div>
                <p className="testimonial-quote">
                  "Com a Gabriela aprendi a comer sem medo e sem culpa. Pela primeira vez, emagreci sem sentir que estava de dieta."
                </p>
                <div className="testimonial-author">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80" 
                    alt="Foto da paciente Mariana" 
                    className="author-avatar" 
                  />
                  <div>
                    <h4 className="author-name">Mariana</h4>
                    <p className="author-age">28 anos</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= SOBRE A NUTRICIONISTA ================= */}
      <section id="sobre" className="section-about">
        <div className="container">
          <div className="about-grid">
            
            <div className="about-img-box">
              <img 
                src="/sobre-gabriela.jpg" 
                alt="Nutricionista Gabriela Ribeiro no consultório com frutas e bloco de anotações" 
              />
            </div>

            <div className="about-text">
              <span className="section-label">Acolhimento Profissional</span>
              <h2 className="section-title">Conheça a Dra. Gabriela Ribeiro</h2>
              <p>
                Sou nutricionista clínica e ajudo pessoas a construírem uma relação pacífica e prazerosa
                com a comida, conquistando o peso ideal sem restrições severas.
              </p>
              <p>
                Meu consultório é um espaço seguro, livre de julgamentos. Meu compromisso é encontrar a 
                estratégia que funciona para a sua rotina real, levando em conta suas preferências e cultura.
              </p>

              <ul className="checklist">
                <li>Especialista em Emagrecimento Saudável</li>
                <li>Prescrição de Suplementação Otimizada</li>
                <li>Plano Alimentar no Aplicativo de Celular</li>
                <li>Suporte Contínuo via WhatsApp</li>
              </ul>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-cta-primary">
                <Icons.WhatsApp />
                <span>Agendar Horário com a Gabriela</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PERGUNTAS FREQUENTES (FAQ) ================= */}
      <section id="faq" className="section-faq">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Tire suas dúvidas</span>
            <h2 className="section-title">Perguntas Frequentes</h2>
          </div>

          <div className="faq-wrapper">
            <details>
              <summary>A consulta online funciona tão bem quanto a presencial?</summary>
              <p>Sim! A consulta online tem o mesmo tempo e dedicação da presencial, com envio de cardápio digital, lista de compras e suporte contínuo via WhatsApp.</p>
            </details>

            <details>
              <summary>Vou ter que cortar carboidratos ou doces?</summary>
              <p>Não. Não trabalhamos com terrorismo nutricional. Alimentos de que você gosta são incluídos nas quantidades corretas para você ter consistência.</p>
            </details>

            <details>
              <summary>A consulta emite recibo para reembolso de convênio?</summary>
              <p>Sim! As consultas são particulares, mas emitimos nota fiscal com laudo médico/nutricional para que você possa solicitar o reembolso junto ao seu plano de saúde.</p>
            </details>
          </div>
        </div>
      </section>

      {/* ================= BANNER FINAL ================= */}
      <section className="banner-cta">
        <div className="container">
          <div className="banner-content">
            <h2 className="banner-title">Pronta para viver com mais saúde e leveza?</h2>
            <p className="banner-desc">
              Dê o primeiro passo hoje. Agende sua primeira avaliação nutricional e comece uma mudança para a vida toda.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-white">
              <Icons.WhatsApp />
              <span>Agendar Avaliação Agora</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <p className="footer-name">Dra. Gabriela Ribeiro</p>
              <p>Nutricionista Clínica e Comportamental • CRN Ativo</p>
            </div>
            <p>© {new Date().getFullYear()} Nutricionista Gabriela Ribeiro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* ================= BOTÃO FLUTUANTE WHATSAPP ================= */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-whatsapp"
        aria-label="Falar no WhatsApp com a Dra. Gabriela"
      >
        <Icons.WhatsApp />
      </a>

    </div>
  );
}
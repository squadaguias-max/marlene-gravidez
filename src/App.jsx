import gravidaHero from './assets/gravida-hero.jpg'
import gravidaApoio from './assets/gravida-apoio.jpg'

const whatsappUrl = 'https://wa.me/5567992301642?text=Ol%C3%A1%2C%20Dra.%20Marlene.%20Gostaria%20de%20uma%20an%C3%A1lise%20sobre%20Sal%C3%A1rio-Maternidade.'
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Rua+7+de+Setembro+837+Centro+Ponta+Pora+MS'

const situations = [
  'Está grávida ou teve um bebê recentemente.',
  'Adotou uma criança ou obteve guarda para fins de adoção.',
  'Passou por uma situação prevista em lei e tem dúvidas sobre o benefício.',
  'Teve o pedido de Salário-Maternidade negado.',
  'Não sabe se atende aos requisitos para solicitar o benefício.'
]

const helpItems = [
  ['01', 'Análise jurídica', 'Avaliação cuidadosa das particularidades do seu caso.'],
  ['02', 'Documentação', 'Orientação clara sobre os documentos necessários.'],
  ['03', 'Pedidos negados', 'Avaliação de indeferimentos realizados pelo INSS.'],
  ['04', 'Acompanhamento', 'Suporte no requerimento e, quando cabível, nas medidas judiciais.']
]

const faqs = [
  ['Quem pode solicitar o Salário-Maternidade?', 'A concessão depende dos requisitos previstos em lei e da situação previdenciária de cada pessoa. Por isso, cada caso deve ser analisado individualmente.'],
  ['Meu pedido foi negado. Ainda posso buscar orientação?', 'Sim. Dependendo do motivo da negativa, podem existir medidas administrativas ou judiciais cabíveis. Uma análise permite identificar as possibilidades aplicáveis.'],
  ['Quais documentos são necessários?', 'A documentação varia conforme cada situação. Nossa equipe orientará quais documentos serão necessários para realizar a análise do caso.'],
  ['Quanto tempo demora?', 'O prazo pode variar conforme o procedimento adotado e a análise realizada pelos órgãos competentes. Não é possível garantir um prazo único para todos os casos.']
]

function WhatsAppButton({ label = 'Falar pelo WhatsApp', light = false }) {
  return <a className={`button ${light ? 'button-light' : 'button-primary'}`} href={whatsappUrl} target="_blank" rel="noreferrer"><span>{label}</span><b aria-hidden="true">↗</b></a>
}

function SectionHeading({ eyebrow, title, text, center = false }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}><span className="section-kicker">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Iprev Previdência Inteligente — início">
          <span className="brand-mark">IP</span>
          <span className="brand-copy"><strong>Iprev</strong><small>Previdência Inteligente</small></span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#direito">Seu direito</a><a href="#como-funciona">Como funciona</a><a href="#sobre">Sobre</a><a href="#duvidas">Dúvidas</a>
        </nav>
        <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow"><i /> Direito Previdenciário · Atendimento em todo o Brasil</span>
            <h1>Teve um bebê recentemente ou <em>está grávida?</em></h1>
            <p className="hero-lead">Você pode ter direito ao Salário-Maternidade.</p>
            <p className="hero-text">Receba uma análise jurídica individual para entender se atende aos requisitos previstos em lei.</p>
            <div className="hero-actions"><WhatsAppButton /><a className="text-link" href="#direito">Entenda seu direito <span aria-hidden="true">↓</span></a></div>
            <div className="trust-row" aria-label="Informações de atendimento">
              <span><b>20 anos</b> de atuação</span><span><b>On-line</b> e presencial</span><span><b>OAB/MS</b> 11.115</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="sun-shape" />
            <div className="hero-photo-frame">
              <img src={gravidaHero} alt="Gestante segurando um sapatinho de bebê junto à barriga" fetchPriority="high" />
            </div>
            <div className="hero-card">
              <span className="card-kicker">Um cuidado que começa pela escuta</span>
              <p>Orientação clara para este novo momento.</p>
              <div className="card-signature"><i>MLG</i><span>Marlene Lolli Ghetti<br/><small>Advogada previdenciarista</small></span></div>
            </div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="leaf leaf-one" /><div className="leaf leaf-two" />
          </div>
        </section>

        <aside className="reassurance" aria-label="Compromissos do atendimento">
          <span>Escuta atenta</span><i>✦</i><span>Análise individual</span><i>✦</i><span>Comunicação clara</span><i>✦</i><span>Atendimento humanizado</span>
        </aside>

        <section className="situations section-pad" id="direito">
          <div className="situations-intro">
            <SectionHeading eyebrow="Seu caso merece atenção" title={<>Você se identifica com alguma <em>destas situações?</em></>} text="Se você responder “sim” para uma delas, seu caso pode ser analisado." />
            <WhatsAppButton />
          </div>
          <div className="situation-list">
            {situations.map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p><b aria-hidden="true">✓</b></article>)}
          </div>
        </section>

        <section className="benefit section-pad">
          <div className="benefit-number">01</div>
          <div className="benefit-copy">
            <span className="section-kicker light">Entenda o benefício</span>
            <h2>O que é o<br/><em>Salário-Maternidade?</em></h2>
            <p>É um benefício previdenciário destinado às pessoas que atendem aos requisitos previstos na legislação em razão da maternidade, adoção ou outras hipóteses legais.</p>
            <p>As regras variam conforme cada situação. Por isso, uma análise individualizada ajuda a compreender o enquadramento e o caminho adequado.</p>
          </div>
          <div className="benefit-note"><i aria-hidden="true">“</i><p>Informação clara para decisões mais seguras em um momento tão importante.</p></div>
        </section>

        <section className="help section-pad">
          <SectionHeading center eyebrow="Como podemos ajudar" title={<>Apoio jurídico em <em>cada etapa.</em></>} text="Do primeiro contato ao acompanhamento do pedido, você recebe orientação compatível com as particularidades do seu caso." />
          <div className="help-grid">
            {helpItems.map(([number,title,text]) => <article key={number}><span>{number}</span><div className="help-icon" aria-hidden="true">{number === '01' ? '◎' : number === '02' ? '≡' : number === '03' ? '↺' : '→'}</div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="mid-cta">
          <div><span>Não precisa descobrir tudo sozinha.</span><h2>Converse com quem pode orientar você.</h2></div>
          <WhatsAppButton light />
        </section>

        <section className="process section-pad" id="como-funciona">
          <SectionHeading eyebrow="Como funciona" title={<>Três passos para ter <em>mais clareza.</em></>} />
          <div className="steps">
            <article><span>01</span><div className="step-line" /><h3>Entre em contato</h3><p>Fale com nossa equipe pelo WhatsApp e conte brevemente sua situação.</p></article>
            <article><span>02</span><div className="step-line" /><h3>Análise do caso</h3><p>Avaliamos as informações e os documentos apresentados por você.</p></article>
            <article><span>03</span><div className="step-line" /><h3>Orientação jurídica</h3><p>Você recebe orientações sobre as possibilidades aplicáveis ao seu caso.</p></article>
          </div>
          <div className="process-action"><WhatsAppButton /></div>
        </section>

        <section className="why section-pad">
          <div className="why-art">
            <img src={gravidaApoio} alt="Mãos apoiadas com cuidado sobre a barriga de uma gestante" loading="lazy" />
            <span>Você não precisa enfrentar suas dúvidas sozinha.</span>
          </div>
          <div className="why-copy">
            <span className="section-kicker">Por que buscar orientação?</span>
            <h2>Informação pode fazer a diferença.</h2>
            <p>Muitas pessoas deixam de solicitar o Salário-Maternidade por acreditarem que não possuem direito ou por desconhecerem as regras do benefício.</p>
            <p>Uma análise jurídica pode esclarecer dúvidas, verificar o enquadramento legal e orientar sobre o procedimento mais adequado para a sua situação.</p>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Quero conversar <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="about section-pad" id="sobre">
          <div className="about-copy">
            <span className="section-kicker">Quem vai orientar você</span>
            <h2>Marlene<br/><em>Lolli Ghetti</em></h2>
            <p className="oab">Advogada · OAB/MS nº 11.115</p>
            <p>Com 20 anos de atuação e foco em Direito Previdenciário, presta assessoria em benefícios do INSS com uma abordagem ética, transparente e individualizada.</p>
            <p>Seu compromisso é oferecer atendimento humanizado, explicar cada etapa do processo e orientar cada cliente de acordo com as particularidades do caso.</p>
            <div className="about-tags"><span>Atendimento personalizado</span><span>Análise individual</span><span>Comunicação transparente</span><span>Conformidade com a OAB</span></div>
          </div>
          <div className="about-visual" aria-label="Iprev Previdência Inteligente">
            <div className="about-arch"><span>MLG</span><small>20 anos de atuação</small></div>
            <div className="about-seal"><b>Iprev</b><span>Previdência<br/>Inteligente</span></div>
          </div>
        </section>

        <section className="faq section-pad" id="duvidas">
          <SectionHeading center eyebrow="Dúvidas frequentes" title={<>Informação simples,<br/><em>sem complicação.</em></>} />
          <div className="faq-list">
            {faqs.map(([question,answer], index) => <details key={question} open={index === 0}><summary><span>{question}</span><b aria-hidden="true">+</b></summary><p>{answer}</p></details>)}
          </div>
        </section>

        <section className="contact section-pad" id="contato">
          <div className="contact-main">
            <span className="section-kicker light">Entre em contato</span>
            <h2>Vamos conversar<br/>sobre o seu caso?</h2>
            <p>Receba uma análise jurídica e entenda quais possibilidades podem se aplicar à sua situação.</p>
            <WhatsAppButton light label="Falar com um especialista" />
          </div>
          <div className="contact-details">
            <div><small>WhatsApp</small><a href={whatsappUrl} target="_blank" rel="noreferrer">(67) 99230-1642</a></div>
            <div><small>Atendimento</small><p>Segunda a sexta, das 9h às 19h</p></div>
            <div><small>Endereço</small><a href={mapsUrl} target="_blank" rel="noreferrer">Rua 7 de Setembro, 837<br/>Centro · Ponta Porã/MS</a></div>
            <div><small>Formato</small><p>On-line em todo o Brasil<br/>e presencial em Ponta Porã</p></div>
          </div>
        </section>

        <section className="map-section" aria-labelledby="map-title">
          <div className="map-heading">
            <div>
              <span className="section-kicker">Atendimento presencial</span>
              <h2 id="map-title">Onde estamos</h2>
            </div>
            <a href={mapsUrl} target="_blank" rel="noreferrer">Abrir no Google Maps <span aria-hidden="true">↗</span></a>
          </div>
          <iframe
            title="Mapa da Iprev Previdência Inteligente em Ponta Porã"
            src="https://www.google.com/maps?q=Rua%207%20de%20Setembro%2C%20837%2C%20Centro%2C%20Ponta%20Por%C3%A3%20-%20MS&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <a className="brand footer-brand" href="#inicio"><span className="brand-mark">IP</span><span className="brand-copy"><strong>Iprev</strong><small>Previdência Inteligente</small></span></a>
          <p>Marlene Lolli Ghetti<br/>OAB/MS nº 11.115</p>
          <p>Advocacia Previdenciária<br/>Atendimento em todo o Brasil</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp<br/><b>(67) 99230-1642</b></a>
        </div>
        <div className="disclaimer">Este conteúdo possui caráter exclusivamente informativo e não representa promessa de resultado. Cada caso depende de análise individual, conforme a legislação aplicável e as normas éticas da OAB. <span>© {new Date().getFullYear()} Iprev.</span></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com Marlene Lolli Ghetti pelo WhatsApp"><span>WhatsApp</span><b aria-hidden="true">✆</b></a>
    </>
  )
}

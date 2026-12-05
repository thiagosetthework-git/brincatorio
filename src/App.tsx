import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowDown, ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight,
  Heart, Lightbulb, LockKeyhole, Printer, ShieldCheck, Sparkles
} from 'lucide-react'

const checkoutUrl = 'https://pay.cakto.com.br/wcys8zr_1365256'

const materials = [
  { title: 'Kit principal', image: '/kit-principal.png', alt: 'Capa real do kit principal com 30 atividades' },
  { title: 'Desafio dos 7 dias', image: '/desafio-7-dias.jpg', alt: 'Material real do Desafio dos 7 Dias Sem Tela' },
  { title: '10 frases para conversar', image: '/frases.jpg', alt: 'Material real com 10 frases para conversar sobre o celular' },
  { title: 'Jardim num Copo', image: '/jardim-num-copo.jpg', alt: 'Capa real do bônus Jardim num Copo' },
  { title: 'Show de Talentos', image: '/show-talentos.jpg', alt: 'Capa real do bônus Show de Talentos da Família' },
  { title: 'Guia Comece Aqui', image: '/guia-comece-aqui.jpg', alt: 'Capa real do Guia Comece Aqui' },
]

const bonuses = [
  { number: 'BÔNUS 01', title: 'Jardim num Copo', text: 'Uma proposta para observar, montar e acompanhar uma pequena experiência de cultivo em casa.', image: '/jardim-num-copo.jpg', value: 'R$ 19,90' },
  { number: 'BÔNUS 02', title: 'Show de Talentos da Família', text: 'Uma atividade para transformar a casa em palco e criar um momento divertido em família.', image: '/show-talentos.jpg', value: 'R$ 19,90' },
  { number: 'BÔNUS 03', title: '10 Frases para Convencer Seu Filho a Largar a Tela', text: 'Frases práticas para ajudar você a conversar com seu filho e fazer a transição para momentos longe das telas.', image: '/10frase-que-funcionam.jpeg', value: 'R$ 17,90' },
  { number: 'BÔNUS 04', title: 'Desafio dos 7 Dias Sem Tela', text: 'Um desafio de sete dias com propostas para criar novas oportunidades de brincadeira e reduzir o tempo de tela.', image: '/desafio-7dias-semtela.jpeg', value: 'R$ 27,90' },
]

const pains = [
  '“O que eu vou fazer então?”',
  'A tela volta depois da birra',
  'Falta uma ideia na hora',
  'Atividades que não engajam',
  'Férias e dias de chuva',
  'Cansaço de inventar tudo',
]

const mechanism = [
  ['Abra o guia', 'Acesse os materiais digitais e veja as orientações para começar.'],
  ['Escolha uma atividade', 'Encontre uma proposta que combine com o tempo e o momento da família.'],
  ['Separe o que precisa', 'Confira os materiais indicados e prepare a brincadeira.'],
  ['Comece a brincar', 'Siga o passo a passo e deixe a atividade acontecer longe da tela.'],
]

const audiences = [
  ['Quando seu filho pede o celular', 'Tenha uma atividade para oferecer no lugar de simplesmente dizer “não”.'],
  ['Quando você não sabe o que propor', 'Escolha uma ideia pronta sem precisar inventar uma brincadeira do zero.'],
  ['Nos dias de chuva ou em casa', 'Encontre opções para ocupar um momento dentro de casa.'],
  ['Nos fins de semana e nas férias', 'Tenha propostas diferentes para variar a rotina da família.'],
  ['Quando quer fazer algo junto', 'Use as atividades como ponto de partida para criar e brincar em família.'],
  ['Quando prefere imprimir', 'Escolha o material, imprima o que quiser e use no ritmo de vocês.'],
]

const benefits = [
  '30 atividades completas com orientações passo a passo.',
  'Ideias sem tela para diferentes momentos da rotina.',
  'Um ponto de partida pronto quando faltar inspiração.',
  'Atividades que podem ser escolhidas conforme o momento.',
  'Materiais digitais para consultar e imprimir.',
  'Desafio dos 7 Dias Sem Tela depois do jantar.',
  '10 frases para ajudar na conversa sobre o celular.',
  'Guia Comece Aqui e dois bônus para ampliar as brincadeiras.',
]

const included = [
  { title: 'Kit Principal — 30 atividades sem tela', detail: 'Com passo a passo e materiais para diferentes momentos e idades', value: 'R$ 67' },
  { title: 'Guia Comece Aqui', detail: 'Para você não ficar perdida na primeira vez', value: 'R$ 17' },
  { title: 'Desafio dos 7 Dias Sem Tela Depois do Jantar', detail: 'Roteiro pronto para criar uma rotina', value: 'R$ 27' },
  { title: '10 Frases para Convencer Seu Filho a Largar a Tela', detail: 'Para não precisar improvisar a conversa', value: 'R$ 17' },
  { title: 'Bônus: Jardim num Copo', detail: 'Atividade criativa para fazer junto', value: 'R$ 19' },
  { title: 'Bônus: Show de Talentos da Família', detail: 'Para um momento especial sem tela', value: 'R$ 19' },
]

const faqs = [
  ['O que é o BRINCATÓRIO?', 'É um kit digital com 30 atividades sem tela, com orientações para ajudar você a escolher uma proposta e começar a brincar em família.'],
  ['Como vou receber o material?', 'Depois da confirmação do pagamento e da liberação do acesso, você recebe as orientações para acessar os arquivos pelo Google Drive.'],
  ['O produto é físico?', 'Não. O BRINCATÓRIO é digital. Você acessa os arquivos e pode imprimir as atividades que quiser.'],
  ['Preciso imprimir tudo?', 'Não. Você escolhe o que deseja usar e pode imprimir aos poucos, conforme a rotina da família.'],
  ['O que vem além das 30 atividades?', 'Você também recebe o Desafio dos 7 Dias Sem Tela, 10 frases para conversar sobre o celular, o Guia Comece Aqui e quatro bônus: Jardim num Copo, Show de Talentos da Família, 10 Frases para Convencer Seu Filho a Largar a Tela e Desafio dos 7 Dias Sem Tela.'],
  ['O pagamento é mensal?', 'Não. O investimento é de R$ 27,00 em pagamento único, sem mensalidade.'],
  ['Tenho garantia?', 'Sim. A compra conta com garantia de 7 dias. Consulte as condições aplicáveis no checkout.'],
  ['Quando posso começar?', 'Assim que o pagamento for aprovado e o acesso liberado, você já pode abrir os materiais, escolher uma atividade e começar.'],
]

function CTA({ label = 'QUERO CONHECER O KIT COMPLETO', href = '#oferta' }: { label?: string; href?: string }) {
  return <a className="btn" href={href}>{label}<ArrowRight size={18} aria-hidden="true" /></a>
}

function SectionTitle({ children, lead }: { children: ReactNode; lead?: string }) {
  return <header className="section-title"><h2>{children}</h2>{lead && <p>{lead}</p>}</header>
}

function ScrollRail({ children, label, className = '', auto = false, interval = 2800 }: {
  children: ReactNode; label: string; className?: string; auto?: boolean; interval?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const items = Children.toArray(children)
  const rendered = auto
    ? [...items, ...items.map((child, index) => isValidElement(child) ? cloneElement(child, { key: 'loop-' + index, 'aria-hidden': true } as any) : child)]
    : items

  useEffect(() => {
    const rail = ref.current
    if (!auto || !rail) return
    const timer = window.setInterval(() => {
      if (paused.current || document.hidden) return
      const first = rail.children[0] as HTMLElement | undefined
      const second = rail.children[1] as HTMLElement | undefined
      if (!first || !second) return
      const step = second.offsetLeft - first.offsetLeft
      const loopWidth = rail.scrollWidth / 2
      if (rail.scrollLeft + rail.clientWidth >= loopWidth - step) rail.scrollLeft = Math.max(0, rail.scrollLeft - loopWidth)
      rail.scrollBy({ left: step, behavior: 'smooth' })
    }, interval)
    return () => window.clearInterval(timer)
  }, [auto, interval, items.length])

  const pause = () => { paused.current = true }
  const resume = () => { paused.current = false }

  return <div className={'rail-stage ' + className}>
    <button className="rail-arrow rail-arrow-left" type="button" aria-label={'Ver itens anteriores: ' + label} onClick={() => { if (ref.current) ref.current.scrollBy({ left: -ref.current.clientWidth * .8, behavior: 'smooth' }); }}><ChevronLeft /></button>
    <div className={'rail' + (auto ? ' rail-loop' : '')} ref={ref} tabIndex={0} role="group" aria-label={label}
      onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume} onPointerDown={pause} onPointerUp={resume}>
      {rendered}
    </div>
    <button className="rail-arrow rail-arrow-right" type="button" aria-label={'Ver próximos itens: ' + label} onClick={() => { if (ref.current) ref.current.scrollBy({ left: ref.current.clientWidth * .8, behavior: 'smooth' }); }}><ChevronRight /></button>
  </div>
}

function ProductStack({ compact = false }: { compact?: boolean }) {
  const covers = ['/kit-principal.png', '/desafio-7-dias.jpg', '/frases.jpg', '/jardim-num-copo.jpg', '/show-talentos.jpg', '/guia-comece-aqui.jpg']
  return <div className={'product-stack' + (compact ? ' product-stack-compact' : '')} aria-label="Composição com as capas reais dos materiais do BRINCATÓRIO">
    {covers.map((src, index) => <img key={src} className={'stack-cover stack-cover-' + index} src={src} alt="" aria-hidden="true" loading="lazy" />)}
    <span className="stack-count"><strong>30</strong><small>ATIVIDADES<br/>SEM TELA</small></span>
  </div>
}


const bookPages = ['/C9.png', ...Array.from({ length: 8 }, (_, index) => `/C${index + 1}.png`)]

function BookPreview() {
  const [page, setPage] = useState(0)
  const swipeStart = useRef<number | null>(null)

  const goToPage = (nextPage: number) => {
    if (nextPage < 0 || nextPage >= bookPages.length) return
    setPage(nextPage)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToPage(page + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToPage(page - 1)
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = event.clientX
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) < 45) return
    goToPage(page + (distance < 0 ? 1 : -1))
  }

  return <div className="hero-book" role="region" aria-label="Livro com nove páginas do BRINCATÓRIO. Use as setas ou deslize para folhear." tabIndex={0} onKeyDown={handleKeyDown}>
    <div className="book-viewport" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { swipeStart.current = null }}>
      <div className="book-track" style={{ transform: `translate3d(-${page * (100 / bookPages.length)}%, 0, 0)` }}>
        {bookPages.map((src, index) => <div className="book-slide" key={src}>
          <img src={src} alt={`Página ${index + 1} de 9 do BRINCATÓRIO`} draggable={false} fetchPriority={index === 0 ? 'high' : undefined} />
        </div>)}
      </div>
      <button className="book-arrow book-arrow-left" type="button" aria-label="Folhear para a página anterior" onClick={() => goToPage(page - 1)} disabled={page === 0}>
        <ChevronLeft aria-hidden="true" />
      </button>
      <button className="book-arrow book-arrow-right" type="button" aria-label="Folhear para a próxima página" onClick={() => goToPage(page + 1)} disabled={page === bookPages.length - 1}>
        <ChevronRight aria-hidden="true" />
      </button>
    </div>
    <div className="book-controls">
      <span className="book-page-count">PÁGINA {page + 1} DE {bookPages.length}</span>
      <div className="book-dots" aria-label="Escolher página">
        {bookPages.map((_, index) => <button key={index} type="button" aria-label={`Ir para a página ${index + 1}`} aria-current={page === index ? 'page' : undefined} className={page === index ? 'active' : ''} onClick={() => goToPage(index)} />)}
      </div>
    </div>
  </div>
}

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return <main>
    <section className="hero" id="inicio">
      <div className="content content-hero hero-flow">
        <h1><span className="hero-title-line">Seu filho larga o celular</span><span className="hero-title-line"><em>sem briga</em> quando você tem</span><span className="hero-title-line">a resposta certa na mão.</span></h1>
        <p className="hero-sub">30 atividades sem tela, prontas para usar hoje. Em menos de 5 minutos você já tem uma atividade no ar e a tela fora de cena, hoje mesmo.</p>
        <BookPreview />
        <ul className="hero-bullets">
          <li><Check /><span>Escolha uma atividade pronta sem precisar inventar uma brincadeira na hora.</span></li>
          <li><Check /><span>Use o passo a passo de cada proposta para preparar e começar.</span></li>
          <li><Check /><span>Tenha alternativas para oferecer quando seu filho pedir o celular.</span></li>
        </ul>
        <a className="btn hero-cta" href="#previas">QUERO VER AS ATIVIDADES<ArrowDown size={16} aria-hidden="true" /></a>
        <div className="hero-trust"><span><LockKeyhole />Compra segura</span><i /><span><Sparkles />Acesso imediato</span><i /><span><ShieldCheck />Garantia 7 dias</span></div>
        <p className="hero-amplitude">30 atividades sem tela + desafio de 7 dias + 2 bônus + guia de orientação.</p>
      </div>
    </section>

    <section className="section pain">
      <div className="content content-narrow section-flow">
        <SectionTitle>Oferecer uma brincadeira <em>não precisa ser uma luta diária.</em></SectionTitle>
        <div className="ornament" aria-hidden="true" />
        <div className="pain-grid">{pains.map((pain, index) => <div className="pain-chip" key={pain}><span>0{index + 1}</span>{pain}</div>)}</div>
        <p className="bridge">Quem quer tirar a tela de cena precisa ter uma brincadeira pronta para colocar em prática.</p>
      </div>
    </section>

    <section className="section section-tint gallery" id="previas">
      <div className="content content-wide section-flow">
        <SectionTitle lead="Veja as capas e os materiais reais que fazem parte do kit.">Antes de conhecer o método, veja o que chega para você.</SectionTitle>
        <ScrollRail label="Materiais reais do BRINCATÓRIO" className="gallery-rail" auto interval={2600}>
          {materials.map((item) => <figure className="gallery-card" key={item.title}><img src={item.image} alt={item.alt} loading="lazy" /><figcaption>{item.title}</figcaption></figure>)}
        </ScrollRail>
        <p className="gallery-note">O kit completo reúne 30 atividades, materiais de apoio, guia e quatro bônus.</p>
      </div>
    </section>

    <section className="section mechanism">
      <div className="content content-medium section-flow">
        <SectionTitle lead="Uma sequência simples para sair da dúvida e chegar à brincadeira.">Uma atividade pronta para cada momento em que falta uma ideia.</SectionTitle>
        <div className="mechanism-grid">
          {mechanism.map(([title, text], index) => {
            const icons = [BookOpen, Lightbulb, Printer, Sparkles]
            const Icon = icons[index]
            return <article key={title}><span className="mechanism-number">0{index + 1}</span><span className="mechanism-icon"><Icon /></span><h3>{title}</h3><p>{text}</p></article>
          })}
        </div>
        <p className="mechanism-close">Você não precisa inventar a próxima brincadeira. Escolha uma proposta e comece.</p>
        <CTA label="QUERO VER O KIT COMPLETO" />
      </div>
    </section>

    <section className="section mid-pitch">
      <div className="content content-medium mid-pitch-grid">
        <div className="mid-pitch-photo">
          <img src="/Ma%CC%83e%20e%20filho%20fazendo%20atividade%20do%20Brincato%CC%81rio.png" alt="Mãe e filho realizando uma atividade do BRINCATÓRIO" loading="lazy" />
          <div className="mid-pitch-cover"><img src="/kit-principal.png" alt="Capa real do kit principal" loading="lazy" /></div>
        </div>
        <div className="mid-pitch-copy">
          <p className="eyebrow">QUANDO A TELA SAI DE CENA</p>
          <h2>Você já tem uma ideia para colocar no lugar.</h2>
          <p>O BRINCATÓRIO reúne atividades com orientações para você escolher uma proposta, separar o que precisa e começar a brincar com seu filho.</p>
          <CTA label="QUERO CONHECER A OFERTA" />
        </div>
      </div>
    </section>

    <section className="section audiences">
      <div className="content content-medium section-flow">
        <SectionTitle lead="As propostas podem entrar em diferentes momentos da rotina da família.">O BRINCATÓRIO faz sentido para você que…</SectionTitle>
        <div className="audience-grid">{audiences.map(([title, text]) => <article key={title}><span><Check /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </div>
    </section>

    <section className="section section-tint receive">
      <div className="content content-narrow section-flow">
        <SectionTitle lead="Um kit digital com atividades, materiais de apoio e bônus para colocar novas ideias em prática.">Tudo reunido para a próxima vez que você ouvir: “Mas o que eu vou fazer?”</SectionTitle>
        <div className="receive-mockup"><ProductStack /></div>
        <article className="receive-card">
          <p className="access-badge">✦ 30 ATIVIDADES + 4 BÔNUS</p>
          <h3>BRINCATÓRIO</h3>
          <p>Um conjunto de propostas para substituir o “não sei o que fazer” por uma atividade que vocês podem começar juntos.</p>
          <ul>{benefits.map((benefit) => <li key={benefit}><Check /><span>{benefit}</span></li>)}</ul>
        </article>
      </div>
    </section>

    <section className="section bonuses">
      <div className="content content-narrow section-flow">
        <header className="bonus-intro"><p>ALÉM DO KIT PRINCIPAL</p><h2>Você também recebe quatro bônus.</h2></header>
        <div className="bonus-grid">{bonuses.map((bonus) => <article className="bonus-card" key={bonus.title}>
          <img src={bonus.image} alt={'Capa real do bônus ' + bonus.title} loading="lazy" />
          <div><p className="bonus-num">{bonus.number}</p><h3>{bonus.title}</h3><p>{bonus.text}</p><div className="bonus-value"><span>Valor: <s>{bonus.value}</s></span><strong>GRÁTIS HOJE!</strong></div></div>
        </article>)}</div>
      </div>
    </section>

    <section className="section testimonials">
      <div className="content content-wide section-flow">
        <SectionTitle lead="Mensagens reais compartilhadas por clientes do BRINCATÓRIO.">Experiências de quem já recebeu o material.</SectionTitle>
        <ScrollRail label="Depoimentos reais de clientes" className="testimonial-rail" auto interval={3400}>
          <figure className="testimonial-card"><img src="/conversa-3.png" alt="Captura de depoimento enviada por cliente" loading="lazy" /></figure>
          <figure className="testimonial-card"><img src="/direct-2.png" alt="Captura de mensagem enviada por cliente" loading="lazy" /></figure>
          <figure className="testimonial-card"><img src="/conversa-1.png" alt="Captura de relato enviado por cliente" loading="lazy" /></figure>
        </ScrollRail>
      </div>
    </section>

    <section className="section offer" id="oferta">
      <div className="content content-narrow section-flow">
        <SectionTitle> TUDO O QUE SERÁ LIBERADO PARA VOCÊ HOJE </SectionTitle>
        <article className="plan-card offer-summary" id="comprar">
          <ul className="value-list">{included.map((item) => <li key={item.title}>
            <Check aria-hidden="true" />
            <div className="value-description"><strong>{item.title}</strong><span>— {item.detail}</span></div>
            <b className="item-value">{item.value}</b>
          </li>)}</ul>
          <div className="value-total"><span>Valor total:</span><strong>R$ 166</strong></div>
          <div className="offer-price">
            <p>BRINCATÓRIO</p>
            <s>R$ 166</s>
            <strong>R$ 27,00</strong>
            <span>(acesso digital imediato)</span>
          </div>
          <a className="btn" href={checkoutUrl} target="_blank" rel="noreferrer"
            onClick={() => { (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.('track', 'InitiateCheckout', { content_name: 'BRINCATÓRIO', content_ids: ['brincatorio-kit'], content_type: 'product', value: 27.00, currency: 'BRL' }) }}>
            QUERO O BRINCATÓRIO AGORA — R$ 27 <ArrowRight size={18} aria-hidden="true" />
          </a>
          <div className="payment-trust"><span><LockKeyhole />Compra segura</span><span><ShieldCheck />Garantia de 7 dias</span><span><ArrowDown />Acesso imediato após aprovação</span></div>
        </article>
        <p className="offer-close">Acesso digital pelo Google Drive após a confirmação do pagamento e liberação.</p>
      </div>
    </section>

    <section className="section purchase-safety">
      <div className="content content-medium safety-layout">
        <article className="guarantee-card"><ShieldCheck /><p className="eyebrow">COMPRA COM TRANQUILIDADE</p><h2>7 dias de garantia.</h2><p>Você conta com 7 dias de garantia, conforme as condições aplicáveis à compra. Consulte as regras no checkout.</p></article>
        <div className="safety-cards">
          <article><LockKeyhole /><div><h3>Compra protegida</h3><p>O pagamento é realizado pela plataforma de checkout.</p></div></article>
          <article><Heart /><div><h3>Escolha no seu ritmo</h3><p>Você acessa os arquivos digitais e escolhe o que deseja imprimir e usar.</p></div></article>
        </div>
      </div>
    </section>

    <section className="section section-tint access-steps">
      <div className="content content-medium section-flow">
        <SectionTitle>Depois da compra, é simples começar.</SectionTitle>
        <div className="steps-grid">
          <article><span>01</span><LockKeyhole /><h3>Faça a compra</h3><p>Pagamento único de R$ 27,00 pelo checkout.</p></article>
          <article><span>02</span><ArrowDown /><h3>Receba o acesso</h3><p>As orientações para acessar o material pelo Google Drive são liberadas após a aprovação.</p></article>
          <article><span>03</span><Printer /><h3>Escolha e comece</h3><p>Abra uma atividade, prepare o que precisa e comece a brincar.</p></article>
        </div>
        <CTA label="QUERO VER A OFERTA" />
      </div>
    </section>

    <section className="section faq" id="duvidas">
      <div className="content content-narrow section-flow">
        <SectionTitle>Antes de comprar, tire suas dúvidas.</SectionTitle>
        <div className="faq-list">{faqs.map(([question, answer], index) => <article className="faq-item" key={question}>
          <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><ChevronDownIcon active={openFaq === index} /></button>
          {openFaq === index && <p>{answer}</p>}
        </article>)}</div>
      </div>
    </section>

    <section className="closing">
      <div className="content content-narrow closing-inner">
        <p>UMA IDEIA PRONTA MUDA O COMEÇO DA BRINCADEIRA</p>
        <h2>Quando o celular sair de cena, <em>você já sabe o que oferecer.</em></h2>
        <p className="closing-lead">Tenha 30 atividades sem tela e materiais de apoio para escolher uma proposta e começar hoje.</p>
        <CTA label="QUERO O BRINCATÓRIO POR R$ 27" />
        <small>Pagamento único. Acesso digital após aprovação.</small>
      </div>
    </section>

    <footer className="footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#inicio">BRINCATÓRIO</a>
        <p>Brincar junto é criar lembranças.</p>
        <small>Produto digital. Acesso disponibilizado após confirmação do pagamento e liberação pela plataforma de entrega.</small>
        <small>© {new Date().getFullYear()} BRINCATÓRIO. Todos os direitos reservados.</small>
      </div>
    </footer>
  </main>
}

function ChevronDownIcon({ active }: { active: boolean }) {
  return <ChevronRight className={active ? 'faq-chevron active' : 'faq-chevron'} aria-hidden="true" />
}

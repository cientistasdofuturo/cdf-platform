
import { useEffect, useState } from 'react'
import {
  HashRouter as BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'

import logo from './assets/logocdf.png'
import './App.css'

const instagram = 'https://www.instagram.com/cdfcientistasdofuturo/'
const email = 'cdfoscientistasdofuturo@gmail.com'

const pilares = [
  {
    numero: '01',
    titulo: 'Ciência transforma',
    texto: 'Acreditamos na ciência como ferramenta de transformação social.',
  },
  {
    numero: '02',
    titulo: 'Juventude inova',
    texto: 'Confiamos na juventude brasileira como futuro da inovação.',
  },
  {
    numero: '03',
    titulo: 'Aprender é descobrir',
    texto: 'Defendemos que a ciência, apesar de desafiadora, pode ser muito divertida.',
  },
]

const trilhas = [
  {
    slug: 'biologia',
    nome: 'Biologia',
    categoria: 'CIÊNCIAS DA VIDA',
    simbolo: '🧬',
    descricao:
      'Explore os seres vivos, suas estruturas, processos e relações com o ambiente.',
    cor: 'verde',
    introducao:
      'A Biologia é a ciência que investiga a vida em suas diferentes formas, escalas e relações. Nesta trilha, você vai explorar desde as estruturas que formam os seres vivos até os ecossistemas dos quais fazemos parte.',
    modulos: [
      {
        numero: '01',
        titulo: 'O que é vida?',
        descricao:
          'Conheça as características que definem os seres vivos e a diversidade da vida.',
      },
      {
        numero: '02',
        titulo: 'O mundo das células',
        descricao:
          'Explore a unidade fundamental dos seres vivos e suas estruturas.',
      },
      {
        numero: '03',
        titulo: 'Genética e hereditariedade',
        descricao:
          'Descubra como as características biológicas são transmitidas.',
      },
      {
        numero: '04',
        titulo: 'Ecologia e biodiversidade',
        descricao:
          'Investigue as relações entre os organismos e o ambiente.',
      },
    ],
  },
  {
    slug: 'quimica',
    nome: 'Química',
    categoria: 'MATÉRIA E TRANSFORMAÇÕES',
    simbolo: '⚗️',
    descricao:
      'Descubra como a matéria se organiza e se transforma ao nosso redor.',
    cor: 'lilas',
    introducao:
      'Tudo ao nosso redor é formado por matéria. A Química nos ajuda a compreender sua composição, suas propriedades e as transformações que acontecem o tempo todo, desde a cozinha até os laboratórios.',
    modulos: [
      {
        numero: '01',
        titulo: 'Matéria e suas propriedades',
        descricao:
          'Investigue o que é matéria e como podemos caracterizá-la.',
      },
      {
        numero: '02',
        titulo: 'Átomos e elementos',
        descricao:
          'Conheça as partículas que formam a matéria e a organização dos elementos.',
      },
      {
        numero: '03',
        titulo: 'Misturas e separações',
        descricao:
          'Explore misturas do cotidiano e métodos de separação.',
      },
      {
        numero: '04',
        titulo: 'Transformações químicas',
        descricao:
          'Observe como reconhecer e compreender as reações químicas.',
      },
    ],
  },
  {
    slug: 'fisica',
    nome: 'Física',
    categoria: 'UNIVERSO E MOVIMENTO',
    simbolo: '⚛️',
    descricao:
      'Investigue as leis que explicam os fenômenos do universo.',
    cor: 'amarelo',
    introducao:
      'Por que os objetos caem? Como a luz se comporta? O que faz um circuito funcionar? A Física investiga essas e muitas outras perguntas sobre o funcionamento do universo.',
    modulos: [
      {
        numero: '01',
        titulo: 'Movimento e forças',
        descricao:
          'Entenda como os objetos se movimentam e interagem.',
      },
      {
        numero: '02',
        titulo: 'Energia no cotidiano',
        descricao:
          'Explore diferentes formas de energia e suas transformações.',
      },
      {
        numero: '03',
        titulo: 'Luz e fenômenos ópticos',
        descricao:
          'Investigue a luz, as cores, os espelhos e as lentes.',
      },
      {
        numero: '04',
        titulo: 'Eletricidade e magnetismo',
        descricao:
          'Descubra os fenômenos elétricos e magnéticos ao nosso redor.',
      },
    ],
  },
]

function useReveal() {
  const location = useLocation()

  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    elementos.forEach((elemento) => observer.observe(elemento))

    return () => observer.disconnect()
  }, [location.pathname])
}

function ScrollToSection() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        const elemento = document.querySelector(location.hash)
        elemento?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash])

  return null
}

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo" onClick={fecharMenu}>
        <img src={logo} alt="Cientistas do Futuro" />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label="Abrir ou fechar menu"
        aria-expanded={menuAberto}
      >
        {menuAberto ? '✕' : '☰'}
      </button>

      <nav className={menuAberto ? 'nav-links aberto' : 'nav-links'}>
        <Link to="/#sobre" onClick={fecharMenu}>
          Quem somos
        </Link>

        <Link to="/#pilares" onClick={fecharMenu}>
          Nossos pilares
        </Link>

        <Link to="/#trilhas" onClick={fecharMenu}>
          Trilhas
        </Link>

        <Link
          to="/#contato"
          className="nav-cta"
          onClick={fecharMenu}
        >
          Faça parte
        </Link>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src={logo} alt="Cientistas do Futuro" />
        <span>construindo o futuro desde o agora.</span>
      </div>

      <div className="footer-contact">
        <a href={`mailto:${email}`}>{email}</a>

        <a href={instagram} target="_blank" rel="noreferrer">
          @cdfcientistasdofuturo
        </a>
      </div>

      <Link to="/#inicio">VOLTAR AO TOPO ↑</Link>
    </footer>
  )
}

function Home() {
  return (
    <main>
      {/* APRESENTAÇÃO */}

      <section className="hero" id="inicio">
        <div className="hero-content">
          <div className="hero-logo reveal">
            <img src={logo} alt="Logo Cientistas do Futuro" />
          </div>

          <div className="hero-text">
            <h1 className="reveal">
              construindo o <span>futuro</span>
              <br />
              desde o <span>agora.</span>
            </h1>

            <p className="hero-subtitle reveal">
              levando a ciência a novos horizontes.
            </p>
          </div>
        </div>
      </section>

      {/* SAIBA MAIS */}

      <Link
        to="/#sobre"
        className="scroll-indicator"
        aria-label="Saiba mais sobre o projeto"
      >
        <span>SAIBA MAIS</span>
        <span className="scroll-arrow" aria-hidden="true">
          ↓
        </span>
      </Link>

      {/* QUEM SOMOS */}

      <section className="about section-padding" id="sobre">
        <div className="section-label reveal">
          <span>01</span>
          <span>QUEM SOMOS</span>
        </div>

        <div className="about-content">
          <div className="about-heading reveal">
            <h2>
              O futuro da ciência
              <br />
              começa <span>aqui.</span>
            </h2>
          </div>

          <div className="about-description reveal">
            <p>
              O <strong>Cientistas do Futuro</strong> é uma organização sem
              fins lucrativos que busca levar a ciência e o método científico
              a crianças de regiões vulnerabilizadas em todo o Brasil.
            </p>

            <p>
              Por meio de oficinas experimentais e recursos educacionais
              gratuitos, queremos aproximar a ciência de quem também pode
              transformá-la.
            </p>

            <Link to="/#trilhas" className="text-link">
              EXPLORE O UNIVERSO CDFs <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PILARES */}

      <section className="pillars section-padding" id="pilares">
        <div className="section-label reveal">
          <span>02</span>
          <span>O QUE NOS MOVE</span>
        </div>

        <div className="pillars-heading reveal">
          <h2>
            NOSSOS <span>PILARES.</span>
          </h2>
        
        </div>

        <div className="pillars-grid">
          {pilares.map((pilar) => (
            <article className="pillar-card reveal" key={pilar.numero}>
              <span className="pillar-number">{pilar.numero}</span>

              <div>
                <h3>{pilar.titulo}</h3>
                <p>{pilar.texto}</p>
              </div>

              <span className="pillar-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* TRILHAS */}

      <section className="trails section-padding" id="trilhas">
        <div className="section-label reveal">
          <span>03</span>
          <span>APRENDIZAGEM</span>
        </div>

        <div className="trails-heading reveal">
          <div>
            

            <h2>
              Conhecimento sem <span>fronteiras.</span>
            </h2>
          </div>

          
        </div>

        <div className="trails-grid">
          {trilhas.map((trilha) => (
            <article
              className={`trail-card ${trilha.cor} reveal`}
              key={trilha.slug}
            >
              <div className="trail-top">
                <span className="trail-category">
                  {trilha.categoria}
                </span>

                <span className="trail-symbol">
                  {trilha.simbolo}
                </span>
              </div>

              <div className="trail-info">
                <h3>{trilha.nome}</h3>
                <p>{trilha.descricao}</p>
              </div>

              <Link
                className="trail-button"
                to={`/trilhas/${trilha.slug}`}
              >
                EXPLORAR TRILHA <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* CONTATO */}

      <section className="join section-padding" id="contato">
        <div className="join-content reveal">
          <span className="eyebrow">
            FAÇA PARTE DESSA DESCOBERTA
          </span>

          <h2>
            A ciência precisa
            <br />
            de <span>mais pessoas.</span>
          </h2>

          <p>
            Acreditamos que transformar a educação científica é um trabalho
            coletivo. Venha construir esse futuro com a gente.
          </p>

          <div className="contact-links">
            <a href={`mailto:${email}`} className="contact-link">
              <span>E-MAIL</span>
              {email}
              <span>↗</span>
            </a>

            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <span>INSTAGRAM</span>
              @cdfcientistasdofuturo
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="join-decoration" aria-hidden="true">
          CDFs
        </div>
      </section>
    </main>
  )
}

function TrailPage() {
  const { slug } = useParams()
  const trilha = trilhas.find((item) => item.slug === slug)

  if (!trilha) {
    return (
      <main className="not-found section-padding">
        <span className="eyebrow">
          404 · PÁGINA NÃO ENCONTRADA
        </span>

        <h1>Ops! Essa trilha não existe.</h1>

        <Link to="/" className="back-link">
          VOLTAR AO INÍCIO ↗
        </Link>
      </main>
    )
  }

  return (
    <main className="trail-page">
      {/* CABEÇALHO DA TRILHA */}

      <section className={`trail-hero ${trilha.cor}`} id="inicio">
        <div className="trail-page-inner">
          <Link to="/#trilhas" className="back-link">
            ← TODAS AS TRILHAS
          </Link>

          <span className="trail-page-symbol">
            {trilha.simbolo}
          </span>

          <span className="eyebrow">
            {trilha.categoria}
          </span>

          <h1>
            {trilha.nome}<span>.</span>
          </h1>

          <p>{trilha.introducao}</p>

          <span className="development-label">
            TRILHA EM DESENVOLVIMENTO
          </span>
        </div>
      </section>

      {/* MÓDULOS */}

      <section className="trail-learning section-padding">
        <div className="section-label">
          <span>01</span>
          <span>SEU PERCURSO DE APRENDIZAGEM</span>
        </div>

        <div className="trail-learning-heading">
          <h2>
            O que vamos <span>explorar?</span>
          </h2>

          <p>
            Cada módulo será desenvolvido para apresentar conceitos,
            estimular perguntas e aproximar a ciência do cotidiano.
          </p>
        </div>

        <div className="module-list">
          {trilha.modulos.map((modulo) => (
            <article className="module-card" key={modulo.numero}>
              <span className="module-number">
                {modulo.numero}
              </span>

              <div className="module-content">
                <h3>{modulo.titulo}</h3>
                <p>{modulo.descricao}</p>

                <span className="module-status">
                  CONTEÚDO EM BREVE
                </span>
              </div>

              <span className="module-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* ATIVIDADES */}

      <section className="trail-activities section-padding">
        <span className="eyebrow">
          APRENDER FAZENDO
        </span>

        <h2>
          Ciência também se <span>experimenta.</span>
        </h2>

        <p>
          A trilha contará com atividades práticas, desafios investigativos
          e materiais complementares. Estamos preparando tudo para você!
        </p>

        <a href={`mailto:${email}`} className="join-button">
          FALE COM OS CDFs <span>↗</span>
        </a>
      </section>

      {/* OUTRAS TRILHAS */}

      <section className="other-trails section-padding">
        <span className="eyebrow">
          CONTINUE EXPLORANDO
        </span>

        <h2>
          Outros caminhos da <span>ciência.</span>
        </h2>

        <div className="other-trails-grid">
          {trilhas
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link
                to={`/trilhas/${item.slug}`}
                className={`other-trail-card ${item.cor}`}
                key={item.slug}
              >
                <span>{item.simbolo}</span>
                <h3>{item.nome}</h3>
                <span className="other-trail-arrow">
                  CONHECER ↗
                </span>
              </Link>
            ))}
        </div>
      </section>
    </main>
  )
}

function AppContent() {
  useReveal()

  return (
    <>
      <ScrollToSection />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trilhas/:slug" element={<TrailPage />} />
      </Routes>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App

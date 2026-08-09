import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, BadgeCheck, Building2, CarFront, Check, ChevronDown,
  Clock3, Eye, FileLock2, Headphones, LockKeyhole, Menu, MessageSquare,
  MapPin, ShieldCheck, Siren, UsersRound, X
} from 'lucide-react'
import './styles.css'

const contact = {
  email: 'bmsecurity@gmail.com',
  whatsapp: '+243 810380217',
  whatsappHref: 'https://wa.me/243810380217',
  gmailHref: 'https://mail.google.com/mail/'
}

const services = [
  {
    icon: ShieldCheck,
    title: 'Gardiennage physique',
    text: 'Des agents formés pour protéger vos sites, vos biens et vos collaborateurs avec discipline et vigilance.'
  },
  {
    icon: Eye,
    title: 'Surveillance électronique',
    text: 'Des solutions de surveillance pensées pour renforcer la détection, le suivi et la réactivité.'
  },
  {
    icon: LockKeyhole,
    title: 'Contrôle d’accès',
    text: 'Maîtrisez les entrées et sorties de vos espaces sensibles avec des procédures de contrôle adaptées.'
  },
  {
    icon: FileLock2,
    title: 'Conseil en sécurité',
    text: 'Analyse des risques et recommandations pratiques pour construire un dispositif de sécurité cohérent.'
  }
]

const sectors = [
  {
    icon: Building2,
    number: '01',
    title: 'Résidences',
    items: ['Maisons', 'Immeubles', 'Copropriétés']
  },
  {
    icon: Siren,
    number: '02',
    title: 'Secteur industriel',
    items: ['Sites industriels', 'Entrepôts', 'Zones sensibles']
  },
  {
    icon: BadgeCheck,
    number: '03',
    title: 'Entreprises commerciales',
    items: ['Commerces', 'Bureaux', 'Établissements professionnels']
  }
]

const trustProofs = [
  {
    icon: MapPin,
    title: 'Présence locale',
    text: 'Intervention à Kinshasa et accompagnement de proximité selon les besoins du site.'
  },
  {
    icon: Clock3,
    title: 'Disponibilité 24h/24',
    text: 'Une équipe pensée pour la surveillance, la réactivité et le suivi continu.'
  },
  {
    icon: UsersRound,
    title: 'Agents qualifiés',
    text: 'Personnel formé aux missions de gardiennage, contrôle et accueil sécurisé.'
  },
  {
    icon: BadgeCheck,
    title: 'Devis clair',
    text: 'Analyse du besoin avant toute proposition, avec une solution adaptée au terrain.'
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [channel, setChannel] = useState('whatsapp')

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const submit = e => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const selectedChannel = data.get('channel')
    const name = data.get('name')?.trim()
    const phone = data.get('phone')?.trim()
    const email = data.get('email')?.trim()
    const service = data.get('service') || 'Non renseigné'
    const need = data.get('message')?.trim()
    const subject = 'Demande de devis BM Security'
    const message = [
      'Bonjour BM Security, je souhaite demander un devis.',
      '',
      `Nom: ${name}`,
      `Téléphone: ${phone}`,
      `Email: ${email || 'Non renseigné'}`,
      `Service souhaité: ${service}`,
      '',
      `Besoin: ${need}`
    ].join('\n')

    if (selectedChannel === 'email') {
      const params = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: contact.email,
        su: subject,
        body: message
      })
      window.open(`${contact.gmailHref}?${params.toString()}`, '_blank', 'noopener,noreferrer')
    } else {
      window.open(`${contact.whatsappHref}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    }

    setSent(true)
    form.reset()
  }

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#accueil" onClick={closeMenu}>
          <img src="/bm-shield.webp" alt="BM Security" />
          <span>
            <strong>BM</strong>
            <small>SECURITY</small>
          </span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#accueil" onClick={closeMenu}>Accueil</a>
          <a href="#apropos" onClick={closeMenu}>À propos</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#secteurs" onClick={closeMenu}>Secteurs</a>
          <a href="#chauffeurs" onClick={closeMenu}>Chauffeurs</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>Demander un devis <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="hero-glow" />
          <div className="hero-content">
            <div className="eyebrow"><span /> SOCIÉTÉ DE SÉCURITÉ & GARDIENNAGE</div>
            <h1>Votre sécurité.<br /><em>Notre mission.</em></h1>
            <p>
              BM Security accompagne les particuliers et les organisations avec
              des solutions de protection fiables, discrètes et adaptées à leurs
              exigences.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href={contact.whatsappHref} target="_blank" rel="noreferrer">WhatsApp <ArrowRight size={18} /></a>
              <a className="btn secondary" href={`mailto:${contact.email}`}>Email <MessageSquare size={18} /></a>
              <a className="btn ghost" href="#services">Services <ChevronDown size={18} /></a>
            </div>
            <div className="hero-proof">
              <span><Check size={16} /> Professionnalisme</span>
              <span><Check size={16} /> Discrétion</span>
              <span><Check size={16} /> Réactivité</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="shield-card">
              <img src="/bm-shield.webp" alt="" />
              <div className="floating-badge">
                <ShieldCheck size={18} />
                <div><strong>Protection</strong><small>24h / 24 • 7j / 7</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <span>PROTÉGER</span><i /> <span>PRÉVENIR</span><i /> <span>INTERVENIR</span>
        </section>

        <section className="trust-proof section">
          <div className="section-heading compact reveal">
            <div>
              <div className="eyebrow gold"><span /> POURQUOI BM SECURITY</div>
              <h2>Des repères clairs<br /><em>pour décider vite.</em></h2>
            </div>
            <p>Avant de confier la sécurité d’un lieu, un client doit voir des garanties simples: présence, disponibilité, qualification et méthode.</p>
          </div>

          <div className="proof-grid">
            {trustProofs.map(({ icon: Icon, title, text }, i) => (
              <article className="proof-card reveal" style={{ '--delay': `${i * 70}ms` }} key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="apropos" className="about-section section">
          <div className="about-copy reveal">
            <div className="eyebrow"><span /> À PROPOS</div>
            <h2>Une sécurité sérieuse,<br /><em>proche du terrain.</em></h2>
            <p>
              BM Security accompagne les particuliers, entreprises et sites sensibles avec
              des solutions de gardiennage, de surveillance et de contrôle pensées pour
              réduire les risques réels. Notre approche repose sur l’écoute, l’évaluation
              du site et une présence professionnelle au quotidien.
            </p>
          </div>

          <div className="about-panel reveal">
            <div className="about-stat">
              <strong>24/7</strong>
              <span>Disponibilité opérationnelle</span>
            </div>
            <div className="about-stat">
              <strong>4</strong>
              <span>Services clés de protection</span>
            </div>
            <div className="about-stat">
              <strong>3</strong>
              <span>Secteurs d’intervention prioritaires</span>
            </div>
          </div>

          <div className="method-grid">
            {[
              ['01', 'Évaluer', 'Comprendre votre site, vos flux, vos accès et vos vulnérabilités.'],
              ['02', 'Protéger', 'Mettre en place les agents, consignes et outils adaptés à votre contexte.'],
              ['03', 'Suivre', 'Maintenir une présence fiable avec reporting, réactivité et ajustements.']
            ].map(([number, title, text], i) => (
              <article className="method-card reveal" style={{ '--delay': `${i * 80}ms` }} key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow"><span /> NOS EXPERTISES</div>
              <h2>Une sécurité pensée<br /><em>pour vos réalités.</em></h2>
            </div>
            <p>Un dispositif de sécurité efficace commence par une compréhension précise de vos risques, de vos espaces et de vos priorités.</p>
          </div>

          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }, i) => (
              <article className="service-card reveal" style={{ '--delay': `${i * 90}ms` }} key={title}>
                <div className="card-number">0{i + 1}</div>
                <div className="icon-box"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="#contact">En savoir plus <ArrowRight size={16} /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="secteurs" className="section dark-section">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow gold"><span /> NOS SECTEURS</div>
              <h2>Une protection adaptée<br /><em>à chaque environnement.</em></h2>
            </div>
            <p>De la résidence familiale au site industriel, nous construisons une réponse cohérente avec le niveau de risque et les contraintes du terrain.</p>
          </div>

          <div className="sector-grid">
            {sectors.map(({ icon: Icon, number, title, items }) => (
              <article className="sector-card reveal" key={title}>
                <div className="sector-top"><span>{number}</span><Icon size={28} /></div>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}><Check size={15} /> {item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="chauffeurs" className="section chauffeur-section">
          <div className="chauffeur-visual reveal">
            <div className="chauffeur-panel">
              <CarFront size={58} />
              <span>BM DRIVER</span>
              <strong>Conduire avec<br />sérénité.</strong>
            </div>
          </div>

          <div className="chauffeur-content reveal">
            <div className="eyebrow"><span /> SERVICE CHAUFFEURS</div>
            <h2>Des chauffeurs<br /><em>à la hauteur.</em></h2>
            <p>Un service de chauffeurs qualifiés qui associe ponctualité, confort, sécurité et discrétion.</p>
            <div className="driver-features">
              <div><Clock3 /><span><strong>Disponibilité</strong><small>24h/24 – 7j/7</small></span></div>
              <div><BadgeCheck /><span><strong>Professionnalisme</strong><small>Une conduite maîtrisée</small></span></div>
              <div><Headphones /><span><strong>Réactivité</strong><small>Un service attentif</small></span></div>
              <div><LockKeyhole /><span><strong>Discrétion</strong><small>Confidentialité garantie</small></span></div>
            </div>
          </div>
        </section>

        <section className="promise">
          <div className="promise-inner reveal">
            <div>
              <div className="eyebrow gold"><span /> NOTRE PROMESSE</div>
              <h2>Une présence qui rassure.<br /><em>Une vigilance qui protège.</em></h2>
            </div>
            <div className="promise-words">
              <span>Protéger</span><span>Prévenir</span><span>Intervenir</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-copy reveal">
            <div className="eyebrow"><span /> PARLONS DE VOTRE SÉCURITÉ</div>
            <h2>Construisons votre<br /><em>dispositif de protection.</em></h2>
            <p>Expliquez-nous votre besoin. Un conseiller pourra ensuite vous orienter vers la prestation la plus adaptée.</p>
            <div className="contact-note"><MessageSquare size={20} /><span>Demande de devis • Étude de besoin • Conseil</span></div>
            <div className="contact-direct">
              <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>{contact.whatsapp}</strong>
              </a>
              <a href={`mailto:${contact.email}`}>
                <span>Email</span>
                <strong>{contact.email}</strong>
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={submit}>
            <div className="form-row">
              <label>Nom complet<input required name="name" placeholder="Votre nom" autoComplete="name" /></label>
              <label>Téléphone<input required name="phone" placeholder={contact.whatsapp} autoComplete="tel" /></label>
            </div>
            <label>Email<input type="email" name="email" placeholder={contact.email} required={channel === 'email'} autoComplete="email" /></label>
            <label>Service souhaité
              <select name="service" defaultValue="">
                <option value="" disabled>Sélectionner un service</option>
                <option>Gardiennage physique</option>
                <option>Surveillance électronique</option>
                <option>Contrôle d’accès</option>
                <option>Conseil en sécurité</option>
                <option>Service chauffeur</option>
              </select>
            </label>
            <label>Envoyer via
              <select name="channel" value={channel} onChange={e => setChannel(e.target.value)}>
                <option value="whatsapp">WhatsApp</option>
                <option value="email">Gmail / Email</option>
              </select>
              <span className="field-hint">
                {channel === 'email'
                  ? 'Gmail s’ouvrira avec le destinataire, l’objet et le message déjà remplis.'
                  : 'WhatsApp s’ouvrira avec la demande déjà rédigée.'}
              </span>
            </label>
            <label>Votre besoin<textarea required name="message" rows="4" placeholder="Décrivez brièvement votre besoin..."></textarea></label>
            <button className="btn primary submit" type="submit">
              {channel === 'email' ? 'Préparer sur Gmail' : 'Préparer sur WhatsApp'} <ArrowRight size={18} />
            </button>
            {sent && <div className="success"><Check size={17} /> Votre message est prêt dans l’application choisie.</div>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="brand footer-brand">
            <img src="/bm-shield.webp" alt="BM Security" />
            <span><strong>BM</strong><small>SECURITY</small></span>
          </div>
          <p>Protéger • Prévenir • Intervenir</p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#secteurs">Secteurs</a>
            <a href="#chauffeurs">Chauffeurs</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} BM Security. Tous droits réservés.</span><span>Société de sécurité et gardiennage</span></div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)

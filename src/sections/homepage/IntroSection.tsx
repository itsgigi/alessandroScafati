import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const areeDiImpiego = [
  'Cinema contemporaneo italiano',
  'Serie TV',
  'Cinema d’autore',
  'Produzioni teatrali',
  'Ruoli d’epoca (secondario)',
]

const puntiDiForza = [
  'Recitazione naturale e cinematografica',
  'Presenza scenica realistica',
  'Adattabilità a ruoli drammatici',
  'Esperienza in produzioni professionali',
  'Italiano neutro + dialetto marsicano/abruzzese autentico',
]

const ctaBase =
  'inline-flex items-center justify-center px-6 py-3 rounded-md font-lato font-medium tracking-wide transition-colors duration-200'
const ctaPrimary = `${ctaBase} bg-gold text-primary hover:bg-gold-light`
const ctaSecondary = `${ctaBase} border border-gold/50 text-gold hover:border-gold hover:text-gold-light`

const labelClassName = 'text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4'

const IntroSection = () => {
  return (
    <section className="bg-black px-4 pt-16 pb-12 md:pt-24 text-zinc-50 font-lato">
      <div className="mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="block font-dancing-script font-semibold text-gold text-5xl md:text-6xl leading-tight">
            Alessandro Scafati
          </span>
          <span className="mt-3 block text-xs md:text-sm font-normal uppercase tracking-[0.25em] text-gold-light/80">
            Attore cinematografico e teatrale italiano
          </span>
        </motion.h1>

        <p className="text-lg md:text-xl font-light text-zinc-100/90 mb-6">
          Attore abruzzese (Avezzano, 1993) per cinema contemporaneo, drammatico e produzioni audiovisive
        </p>

        <p className="text-base md:text-[1.05rem] font-light leading-relaxed text-zinc-300 mb-10">
          Alessandro Scafati è un attore italiano nato ad Avezzano (L'Aquila) nel 1993, attivo tra
          cinema, teatro e audiovisivo. Lavora in produzioni contemporanee e cinema d'autore, con una
          recitazione naturale e realistica, adatta a ruoli drammatici, moderni e di genere. Nel 2026 
          ha lavorato con Nanni Moretti nel film "Succederà questa notte" e nella fiction Rai "Una 
          finestra vista lago" diretta da Marco Pontecorvo.
        </p>

        <div className="flex gap-4 mb-14 flex-wrap justify-center">
          <Link to="/showreel" className={ctaPrimary}>Guarda lo showreel</Link>
          <Link to="/contatti" className={ctaSecondary}>Contatti casting</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-0 mb-12 border-y border-gold/15 py-10">
          <div className="md:border-r md:border-gold/15 md:px-6">
            <h2 className={labelClassName}>Aree di impiego</h2>
            <ul className="space-y-2 font-light text-zinc-200">
              {areeDiImpiego.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
          <div className="md:px-6">
            <h2 className={labelClassName}>Punti di forza</h2>
            <ul className="space-y-2 font-light text-zinc-200">
              {puntiDiForza.map((punto) => (
                <li key={punto}>{punto}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-base font-light text-zinc-300">
          Disponibile per casting nazionali e internazionali —{' '}
          <Link to="/contatti" className="text-gold underline underline-offset-4 decoration-gold/40 hover:text-gold-light hover:decoration-gold-light transition-colors">
            contatti
          </Link>
        </p>
      </div>
    </section>
  )
}

export default IntroSection

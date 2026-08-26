import { Link } from 'react-router-dom'
import Picture from '../components/Image.jsx'
import { restaurant } from '../data/restaurant.js'
import { usePageTitle } from '../components/Seo.jsx'

const VALUES = [
  {
    title: 'The market, not the truck',
    body: 'Produce is bought that morning from the same two stands in Sunset Park. If the figs are tired, they are not on the plate.',
  },
  {
    title: 'Wood, not a switch',
    body: 'The oven runs on oak. Pizza, branzino, and the pork chop all pass through fire you can hear from the bar.',
  },
  {
    title: 'A neighborhood table',
    body: 'We kept the Carroll Gardens habit: regulars by first name, a spare two-top for walk-ins, and a list that does not shout.',
  },
]

export default function About() {
  usePageTitle('Our story — Bella Vista')

  return (
    <div className="bg-cream pt-24 pb-24">
      <header className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="eyebrow text-olive">Since {restaurant.since}</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] font-light italic sm:text-6xl">
          In the neighborhood, with the neighborhood at the table.
        </h1>
      </header>

      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-6 px-4 text-center sm:px-6">
        <div className="border-t border-olive/40 pt-5">
          <p className="font-display text-5xl font-light italic text-olive">{restaurant.since}</p>
          <p className="mt-2 text-ink-soft">
            Carroll Gardens. Twenty-eight seats, an oven slightly too large, neighbors who stayed.
          </p>
        </div>
        <div className="border-t border-olive/40 pt-5">
          <p className="font-display text-5xl font-light italic text-olive">2025</p>
          <p className="mt-2 text-ink-soft">
            Williamsburg. Taller windows on North 8th, a quieter bar, the same fire.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-3xl space-y-5 px-4 text-base leading-relaxed text-ink-soft sm:px-6">
        <p>
          Bella Vista opened in Carroll Gardens in 2018 as a twenty-eight-seat room with a wood oven
          that was slightly too large for the kitchen. People came for cacio e pepe and stayed for
          the last Amaro. We never wanted a second location until the first one started turning
          away neighbors we knew by name.
        </p>
        <p>
          Williamsburg, 2025: taller windows on North 8th, a quieter bar, the same pasta rolled
          before noon. The menu did not get fancier. It got a little more room to breathe — a
          branzino that can come out whole, a Barolo that can sit in a glass without rushing.
        </p>
        <p>
          We still close Mondays. We still print the card every afternoon. And Chiara is still on
          the pass when the room is loudest.
        </p>
        <p>
          If you knew us on Smith Street, this is the same fire. If you are new, come hungry and
          leave slowly.
        </p>
      </div>

      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Picture
          name="chef"
          width={1200}
          height={1500}
          className="block aspect-4/5 w-full overflow-hidden"
          imgClassName="h-full w-full object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div>
          <p className="eyebrow text-olive">{restaurant.chef.title}</p>
          <h2 className="mt-3 font-display text-5xl font-light italic">{restaurant.chef.name}</h2>
          <p className="mt-5 leading-relaxed text-ink-soft">{restaurant.chef.bio}</p>
          <blockquote className="mt-8 border-l-2 border-olive pl-5 font-display text-2xl italic">
            {restaurant.chef.quote}
          </blockquote>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
        {VALUES.map((v) => (
          <article key={v.title} className="border-t border-ink/12 pt-6">
            <h3 className="font-display text-2xl font-light italic">{v.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{v.body}</p>
          </article>
        ))}
      </section>

      <div className="mt-16 text-center">
        <Link to="/reserve" className="btn-line text-ink">
          Book a table
        </Link>
      </div>
    </div>
  )
}

import Carousel from './components/Carousel'

const demoItems = [
  {
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    subtitle: 'Montañas al amanecer',
    alt: 'Montañas con luz dorada',
  },
  {
    image: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1600&auto=format&fit=crop',
    subtitle: 'Café y laptop en escritorio',
    alt: 'Taza de café y laptop',
  },
  {
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop',
    subtitle: 'Ciudad nocturna con luces',
    alt: 'Ciudad con bokeh',
  },
  {
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    subtitle: 'Bosque y neblina suave',
    alt: 'Árboles con neblina',
  },
  {
    image: 'https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=1600&auto=format&fit=crop',
    subtitle: 'Playa al atardecer',
    alt: 'Playa con sol bajo',
  },
]

export default function App() {
  return (
    <main className="min-h-dvh bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-4">Carrusel responsivo</h1>
        <p className="text-neutral-600 dark:text-neutral-300 mb-6">
          Cards con imagen y subtítulo. Desliza, usa flechas o auto-play.
        </p>
        <Carousel items={demoItems} />
      </div>
    </main>
  )
}

/** Grand titre éditorial en haut de chaque page (« About Me », « My Projects »…). */
export default function PageHeader({ title, intro }) {
  return (
    <div className="container-page pt-20 pb-16 sm:pt-28 sm:pb-24">
      <h1 className="text-display font-normal">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg text-black/75">{intro}</p>}
    </div>
  )
}

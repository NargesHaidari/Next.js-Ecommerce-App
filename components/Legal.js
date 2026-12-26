const styles = {
  page: "mx-auto max-w-3xl px-5 py-12",
  title: "text-4xl font-bold tracking-tight",
  updated: "mt-2 text-sm opacity-60",
  demo: "mt-6 rounded-2xl bg-primary-light p-4 text-sm text-dark",
  heading: "mt-10 text-xl font-bold",
  text: "mt-3 leading-relaxed opacity-80",
}

export default function Legal({ title, sections }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.updated}>Last updated December 2026</p>
      <p className={styles.demo}>ShikShop is a demo project. This text is a sample and has no legal effect.</p>

      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className={styles.heading}>{section.heading}</h2>
          <p className={styles.text}>{section.text}</p>
        </section>
      ))}
    </div>
  )
}

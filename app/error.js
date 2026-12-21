"use client"

const styles = {
  page: "mx-auto max-w-xl px-5 py-24 text-center",
  title: "text-4xl font-bold tracking-tight",
  text: "mt-4 opacity-70",
  button: "mt-8 rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function ErrorPage({ reset }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.text}>We could not load this page. Please try again.</p>
      <button onClick={reset} className={styles.button}>
        Try again
      </button>
    </div>
  )
}

import ResetForm from "@/components/ResetForm"

export const metadata = { title: "Reset password" }

const styles = {
  page: "px-5 py-16",
}

export default async function Reset({ searchParams }) {
  const { token } = await searchParams

  return (
    <div className={styles.page}>
      <ResetForm token={typeof token === "string" ? token : ""} />
    </div>
  )
}
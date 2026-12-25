import ForgotForm from "@/components/ForgotForm"

export const metadata = { title: "Forgot password" }

const styles = {
  page: "px-5 py-16",
}

export default function Forgot() {
  return (
    <div className={styles.page}>
      <ForgotForm />
    </div>
  )
}
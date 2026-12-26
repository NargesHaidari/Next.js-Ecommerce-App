import Legal from "@/components/Legal"

export const metadata = { title: "Privacy policy" }

const sections = [
  { heading: "What we collect", text: "We store your name, email address, shipping address and order history so we can run your account and deliver your orders." },
  { heading: "How we use it", text: "Your details are used to process orders, send order and account emails, and keep the store secure. We do not sell your data." },
  { heading: "Passwords", text: "Passwords are stored as one-way hashes. We cannot read them, and we will never ask you for yours by email." },
  { heading: "Payments", text: "Card details are handled by our payment provider and are never stored on our servers." },
  { heading: "Your choices", text: "You can ask to see, correct or delete the data we hold about you by contacting us." },
]

export default function Privacy() {
  return <Legal title="Privacy policy" sections={sections} />
}

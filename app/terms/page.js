import Legal from "@/components/Legal"

export const metadata = { title: "Terms of service" }

const sections = [
  { heading: "Using the store", text: "By creating an account or placing an order you agree to these terms. You must give accurate details and keep your password private." },
  { heading: "Orders and prices", text: "Prices are shown in US dollars. An order is confirmed once payment is received, and we may cancel an order if an item is unavailable or a price was shown by mistake." },
  { heading: "Delivery", text: "Delivery is free on every order. We will email you when your order is on its way, and delivery times depend on your address." },
  { heading: "Accounts", text: "We may close an account that is used to abuse the store. You can ask us to delete your account at any time." },
  { heading: "Changes", text: "We may update these terms from time to time. The date at the top shows when they last changed." },
]

export default function Terms() {
  return <Legal title="Terms of service" sections={sections} />
}

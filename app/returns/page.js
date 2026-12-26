import Legal from "@/components/Legal"

export const metadata = { title: "Returns and refunds" }

const sections = [
  { heading: "30 day returns", text: "You can return most items within 30 days of delivery if they are unused and in their original packaging." },
  { heading: "How to return", text: "Contact us with your order number. We will send you the return details and a confirmation once we receive the item." },
  { heading: "Refunds", text: "Refunds go back to your original payment method within 5 to 10 business days after we receive the return." },
  { heading: "Damaged items", text: "If something arrives damaged or wrong, tell us within 7 days and we will replace it or refund you in full." },
]

export default function Returns() {
  return <Legal title="Returns and refunds" sections={sections} />
}

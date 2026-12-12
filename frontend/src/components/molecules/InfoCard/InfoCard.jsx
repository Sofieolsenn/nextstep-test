import "./InfoCard.css"

// The ways a card can tilt, and the global CSS classes they use (see index.css)
const tilts = {
  left: "tilt-left",
  right: "tilt-right",
  none: "",
}

// A card that looks like a note taped to the page, for example:
// <InfoCard number="01" title="A roadmap to lean on" text="..." tilt="right" />
// Without tilt, the card is straight.
function InfoCard({ number, title, text, tilt = "none" }) {
  // The CSS classes: "info-card" + the tape + the tilt, for example "info-card taped tilt-right"
  const className = "info-card taped " + tilts[tilt]

  return (
    <article className={className}>
      <p className="info-card-number">{number}</p>
      {/* An h2, because the cards come right after the h1 on the page. It looks the same as before */}
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  )
}

export default InfoCard

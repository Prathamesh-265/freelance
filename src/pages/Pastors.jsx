import Reveal from "../components/Reveal";

const verses = [
  {
    ref: "2 Corinthians 4:6-8",
    text: (
      <>
        For it is the God who commanded light to shine out of darkness, who has shone in our
        hearts to give the light of the knowledge of the glory of God in the face of Jesus
        Christ. <sup>7</sup> But we have this treasure in earthen vessels, that the excellence
        of the power may be of God and not of us. <sup>8</sup> We are hard pressed on every
        side, yet not crushed; we are perplexed, but not in despair;
      </>
    ),
  },
  {
    ref: "John 1:3-9",
    text: (
      <>
        Through him all things were made; without him nothing was made that has been made.{" "}
        <sup>4</sup> In him was life, and that life was the light of all mankind.{" "}
        <sup>5</sup> The light shines in the darkness, and the darkness has not overcome it.{" "}
        <sup>6</sup> There was a man sent from God whose name was John. <sup>7</sup> He came as
        a witness to testify concerning that light, so that through him all might believe.{" "}
        <sup>8</sup> He himself was not the light; he came only as a witness to the light.{" "}
        <sup>9</sup> The true light that gives light to everyone was coming into the world.
      </>
    ),
  },
  {
    ref: "Genesis 1:3-5",
    text: (
      <>
        And God said, “Let there be light,” and there was light. <sup>4</sup> God saw that the
        light was good, and he separated the light from the darkness. <sup>5</sup> God called
        the light “day,” and the darkness he called “night.” And there was evening, and there
        was morning—the first day.
      </>
    ),
  },
];

export default function Pastors() {
  return (
    <main className="overflow-x-clip">
      {/* Page header */}
      <section className="px-6 pb-16 pt-16 text-center">
        <h1 className="word mx-auto max-w-3xl font-serif text-5xl font-semibold leading-tight md:text-6xl">
          Page Tagline Goes Here
        </h1>
      </section>

      {/* Content */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="border-b border-slate-300 pb-6 font-serif text-4xl md:text-5xl">
              Meet the Pastors
            </h2>
          </Reveal>

          <div className="mt-14 grid items-start gap-12 md:grid-cols-[5fr_7fr]">
            {/* Photo */}
            <Reveal variant="left" className="md:sticky md:top-32">
              <img
  src="/images/pastor.jpg"
  alt="Pastor"
  className="aspect-[4/5] w-full rounded-xl object-cover object-[37%_center] shadow-xl"
/>
            </Reveal>

            {/* Text */}
            <Reveal variant="right" delay={150}>
              <h3 className="font-serif text-3xl md:text-4xl">Bro. Njoge Ricky Emma</h3>

              <div className="mt-6 space-y-6 text-xl leading-relaxed text-slate-600">
                <p>Vision from God.</p>
<p><strong className="text-ink">Travels:</strong> all over Kampala State, Western Uganda and Kenya.</p>
<p><strong className="text-ink">Family:</strong> Father of 5 children with a good spiritual life.</p>
              </div>

              <p className="mt-10 text-xl text-slate-600">Favorite life verses:</p>
              <div className="mt-5 space-y-5">
                {verses.map((v, i) => (
                  <blockquote
                    key={i}
                    className="border-l-4 border-accent bg-paper py-4 pl-6 pr-4 transition-transform duration-300 hover:translate-x-1.5"
                  >
                    <p className="text-lg font-semibold text-accent">{v.ref}</p>
                    <p className="mt-1 text-xl italic text-slate-600">{v.text}</p>
                  </blockquote>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
import Reveal from "./Reveal";

const REVIEWS = {
  motors: [
    ["Chidi A.", "Ibadan", "Smooth process. The car was exactly as described and the papers were ready."],
    ["Funke O.", "Ile-Ife", "Honest pricing and no stress. Paying in instalments was easy to follow."],
    ["Tunde B.", "Osogbo", "They answered all my questions on WhatsApp before I even visited."],
  ],
  home: [
    ["Ngozi E.", "Ile-Ife", "The mattress is very comfortable and delivery was on time."],
    ["Bisi K.", "Ibadan", "Lovely pillows and a beautiful lamp, just as in the pictures."],
    ["Samuel D.", "Ilesa", "Good quality bed frame at a fair price."],
  ],
};

export default function Reviews({ mode }: { mode: "motors" | "home" }) {
  return (
    <section className="px-5 pb-14">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-tight">What customers say</h2>
        <p className="mb-7 mt-2 text-mute"></p>
        <div className="grid gap-4 sm:grid-cols-3">
          {REVIEWS[mode].map(([name, place, text], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <div className="h-full rounded-[14px] border border-line bg-white p-5">
                <span className="block text-gold">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <p className="my-2 text-ink">{text}</p>
                <b>{name}</b> <span className="text-mute">{place}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

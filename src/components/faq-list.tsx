import type { FaqItem } from "@/content/site";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <article key={item.question}>
          <h2>{item.question}</h2>
          {item.answer ? (
            <p>{item.answer}</p>
          ) : (
            <p className="unconfirmed">Pending verification. This answer will appear after the hotel confirms it.</p>
          )}
        </article>
      ))}
    </div>
  );
}

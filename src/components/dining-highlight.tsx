export function DiningHighlight({ title, text }: { title: string; text: string }) {
  return (
    <article className="dining-topic">
      <h2>{title}</h2>
      <p>{text}</p>
      <p className="unconfirmed">Menu details to be confirmed</p>
    </article>
  );
}

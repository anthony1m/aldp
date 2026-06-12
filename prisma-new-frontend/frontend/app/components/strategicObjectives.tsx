type StrategicObjectiveProps = {
  image?: string | null;
  title?: string | null;
  alt?: string;
};

export default function StrategicObjective({
  image,
  title,
  alt,
}: StrategicObjectiveProps) {
  return (
    <article className="objective-card">
      {image ? <img src={image} alt={alt ?? title ?? "Strategic objective"} /> : null}
      <p>{title}</p>
    </article>
  );
}

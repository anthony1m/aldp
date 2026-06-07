type StrategicObjectiveProps = {
  image: string;
  title: string;
  alt: string;
};

export default function StrategicObjective({
  image,
  title,
  alt,
}: StrategicObjectiveProps) {
  return (
    <article className="objective-card">
      <img src={image} alt={alt} />
      <p>{title}</p>
    </article>
  );
}
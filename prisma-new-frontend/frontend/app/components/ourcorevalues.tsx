type OurCoreValuesProps = {
  title?: string | null;
  description?: string | null;
};

export default function OurCoreValues(props: OurCoreValuesProps) {
  return (
    <div>
      <h2 className="ourcorevalues-title">{props.title}</h2>
      {props.description ? (
        <p className="ourcorevalues-description">{props.description}</p>
      ) : null}
    </div>
  );
}

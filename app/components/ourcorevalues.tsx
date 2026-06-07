type OurCoreValuesProps = {
  title: string;
  description: string;
};

export default function OurCoreValues(props: OurCoreValuesProps) {
  return (
    <div>
      <h2 className="ourcorevalues-title">{props.title}</h2>
      <p className="ourcorevalues-description">{props.description}</p>
    </div>
  );
}

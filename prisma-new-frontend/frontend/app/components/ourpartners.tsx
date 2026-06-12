type OurpartnersProps = {
    image: string;
    alt: string;
};
export default function Ourpartners({ image, alt }: OurpartnersProps) {
    return (
        <div>
            <img src={image} alt={alt} />
        </div>
    );
}

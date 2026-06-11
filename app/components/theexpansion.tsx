import type { ApiSection } from "@/lib/api";
import { mediaUrl } from "@/lib/media";

type TheExpansionProps = {
  items?: ApiSection[];
};

export default function TheExpansion({ items }: TheExpansionProps) {
  const expansionItems = items ?? [];

  return (
    <div className="theexpansion-list">
      {expansionItems.map((item, index) => {
        const title = item.title ?? "Expansion";
        const image = mediaUrl(item.imageURL);

        return (
          <div key={item.id ?? `${title}-${index}`}>
            {image ? (
              <img
                src={image}
                className="theexpansion-img"
                alt={title}
              />
            ) : null}
            <h2 className="theexpansion-h">{title}</h2>
            {item.description ? (
              <p className="theexpansion-description">{item.description}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

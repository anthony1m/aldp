import { backendMediaUrl } from "@/lib/media";

export type TeamMember = {
  id?: number | string;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  imageURL?: string | null;
};



type TeamMembersSectionProps = {
  members?: TeamMember[];
};

export default function TeamMembersSection({
  members,
}: TeamMembersSectionProps) {
  const displayedMembers = members ?? [];

  return (
    <section className="ourteammembers-section">
      <div className="ourteammembers-header">
        <h1 className="ourteammembers-title">OUR TEAM MEMBERS</h1>
      </div>

      <div className="ourteammembers-list">
        {displayedMembers.map((member, index) => {
          const title = member.title || "Team member";
          const image = backendMediaUrl(member.imageURL, member.image || "");

          return (
            <div
              className="ourteammembers-card"
              key={member.id ?? `${title}-${index}`}
            >
              <img src={image} className="ourteammembers-img" alt={title} />
              <h2 className="ourteammembers-name">{title}</h2>
              {member.description ? (
                <p className="ourteammembers-role">{member.description}</p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

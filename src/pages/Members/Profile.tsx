// pages/Members/Profile.tsx
import React from "react";
import { useParams } from "react-router-dom";
import { membersInitial } from "../../api/mock";

export default function MemberProfile() {
  const { id } = useParams();
  const member = membersInitial.find(m => m.id === id);

  if (!member) return <div>Member not found</div>;

  return (
    <div>
      <h1 className="text-xl font-semibold mb-2">{member.name}</h1>
      <p><strong>Email:</strong> {member.email}</p>
      <p><strong>Role:</strong> {member.role}</p>
    </div>
  );
}

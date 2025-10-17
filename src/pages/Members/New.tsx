import React , { useState } from "react";
import MemberForm from "../../components/Members/MemberForm"; 
import { useNavigate } from "react-router-dom";
import { membersInitial } from "../../api/mock";
import { v4 as uuidv4} from "uuid";

export default function NewMemberPage() {
    const navigate = useNavigate();
    const [members,setMembers] = useState(membersInitial);

    const onSubmit = (data: any) => {
        const newMember = { id: uuidv4(), ...data};
        setMembers((s) => [newMember, ...s]);
        // redirect to members list

        navigate("/members");
    };
    return (
        <div>
            <h1 className="text-xl font-semibold mb-4">Add New Member</h1>
            <MemberForm onSubmit={onSubmit}/>
        </div>
    );
}
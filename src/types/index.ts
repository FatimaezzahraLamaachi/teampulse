export type Member = {
    id : string;
    name : string ;
    email : string ;
    role : string ;
};

export type Task = {
    id : string;
    title : string;
    description?: string;
    deadline?: string;
    assigneeId?: string;
    status?: "todo" | "in-progress" | "done";
};
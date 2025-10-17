import type{ Task } from "../types";
import type { Member } from "../types";

export const membersInitial : Member[] = [
    {id:"1",name:"Fatimaezzahra",email:"fatima@gmail.com",role:"Developer"},
    {id:"2",name:"Amine",email:"Amine@gmail.com",role:"Designer"},
];
export const tasksInitial : Task[] = [
    {id:"t1",title:"Setup repo",description:"Init project",deadline:"2025-10-20",assigneeId:"1",status:"done"},
    {id:"t2",title:"Design homepage",description:"Wireframes",deadline:"2025-10-25",assigneeId:"2",status:"in-progress"},
];

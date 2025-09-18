import inngest from "..client.js"
import Ticket from "../..models/ticket.js"
import User from "../../models/user.js"
import { NonRetriableError } from "inngest";
import analyzeTicket from "../../utils/ai.js";
 export const onTicketcreation=inngest.createFunction(
        {id:"ticket-creation" },
        {event: "ticket/created" },
       async({event,step})=>{
          try{
               const {ticketId}=event.data
               const ticket= await step.run("fetch-ticket", async () => {
                  const ticketObject= Ticket.findOne({ticketId})
                  if(!ticketObject)
                  {
                    throw new NonRetriableError("User no longer exists in our database")
                  }
                  return ticketObject;

                });

                await step.run("update-ticket-status",async()=>{
                    await Ticket.findbyIdAndUpdate(
                       ticket._id,{status:"TODO"}
                    )
                })
                const aiResponse= await analyzeTicket(ticket)
                
                 const relatedskills = await step.run("ai-processing", async () => {
                  let skills = [];
                  if (aiResponse) {
                  await Ticket.findByIdAndUpdate(ticket._id, {
                  priority: !["low", "medium", "high"].includes(aiResponse.priority)
                    ? "medium"
                    : aiResponse.priority,
                   helpfulNotes: aiResponse.helpfulNotes,
                   status: "IN_PROGRESS",
                   relatedSkills: aiResponse.relatedSkills,
                  });
                skills = aiResponse.relatedSkills;
                }
                return skills;
                });
                const moderator= await step.run("assign-moderator",async()=>{
                    const user =await User.findOne({
                        role:"moderator",
                        skills:{
                           $elemMatch: {
                           $regex: relatedskills.join("|"),
                           $options: "i",
                        },
                    },
                    })
                })
                
          }
          catch(err){

          }
       })


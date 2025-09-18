import inngest from "..client.js"
import User from "../..models/user.js"
import { NonRetriableError } from "inngest";
export const onuserSignup=inngest.createFunction(
    { id: "user-signup" },
    { event: "user/signup" },
    async ({ event, step }) => {
       try{
           const {email}=event.data
           const user= await step.run("find-user", async () => {
                const userObject= User.findOne({email})
                if(!userObject)
                {
                    throw new NonRetriableError("User no longer exists in our database")
                }
                return userObject;
         });
         await step.run("send-welcome-email",async()=>{
            const subject="Welcome to Ticketer"
            const message=`Hi,
            \n\n
            Tjhanks for signing up.
            We are gald to have you on board!`
            await sendmail(user.email,subject,message)
         })
         response:{success:true}
       }
       catch(error){
            console.log("Error running step",error.message)
            response:{success:false}
       }
    }
)
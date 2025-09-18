import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/user.js"

export const signup= (async (req,res)=>{
     try{
            const {email,password, skills=[]}=req.body
            const hashed= bcrypt.hash(password,10)
            const user= await User.create({email,password:hashed,skills})
            await inngest.send({
                name:"user-signup",
                data:email,
            })
            const token = jwt.sign({
                _id:user._id,
                role:user.role
            },process.env.JWT_SECRET)
            res.json(user,token)
     }
     catch(error){
        res.status(401).json({error:"Signup failed"})
     }
})
export const login=(async(req,res)=>{
    try{
       const{email,password}=req.body
       const user=User.findOne({email})
       if(!user)
       {
        res.status(401).json({error: "No user found"})
       }
       const isMatched=bcrypt.compare(password,user.pasword)
       if(!isMatched)
       {
        res.status(401).json({error: "Invalid Credentials"})
       }
        const token = jwt.sign({
            _id:user._id,
            role:user.role
        },process.env.JWT_SECRET)
        res.json(user,token)
    }
    catch(error){
       res.status(401).json({error:"Login failed"})
    }

})
export const logout=(async(req,res)=>{
    try{
        const token=req.headers.authorization.split("")[1]
        if(!token)
        {
            res.status(401).json("No token found");
        }
        jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
            if(err)
            {
                 res.status(401).json({err:"Unauthorized"});
            }
            res.json("Logout Successful")
        })
    }
    catch(error){
        res.status(401).json({error:"Logout failed"})
    }
    
})

export const updateUser = async (req, res) => {
  const { skills = [], role, email } = req.body;
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ eeor: "Forbidden" });
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "User not found" });

    await User.updateOne(
      { email },
      { skills: skills.length ? skills : user.skills, role }
    );
    return res.json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Update failed", details: error.message });
  }
}

export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Forbidden" });
    }

    const users = await User.find().select("-password");
    return res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Update failed", details: error.message });
  }
}


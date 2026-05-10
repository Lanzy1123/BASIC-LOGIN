const express = require("express");
const app = express();
const bcrypt = require("bcryptjs");

app.listen(3000,()=>{
   console.log("server @ 3000");
});

//middleware
app.use(express.json());


users=[];

app.get("/users",(req,res)=>{
   try{
      res.status(200).json(users);
   } catch(err) {
      res.status(500).json({message:err.message});
   }
});

app.post("/users",async(req,res)=>{
try {
const hashedPassword = await bcrypt.hash(req.body.password,10);
   const user = {"name":req.body.name,
                 "email":req.body.email,
                 "password":hashedPassword
                 }
   console.log(hashedPassword);              
   users.push(user);          
   res.status(201).json({...user,"data":"created sucessfully"})
   } catch(err) {
      res.status(500).json({message:err.message})
   }
});

app.post("/users/auth", async(req, res) => {
  const { password } = req.body;

  for (const user of users) {
    const status = await bcrypt.compare(password, user.password);
    if (status) {
      return res.status(200).json({ name: user.name, data: "successful" });
    }
  }

  // If no match was found after checking all users
  res.status(404).send("Not Found 404");
});
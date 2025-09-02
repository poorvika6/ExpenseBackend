const express=require('express');
const mongoose=require('mongoose');
const app=express();
const PORT=5000;
const Expense=require("./Schema")
const cors=require('cors');
app.use(express.json());
app.use(cors());
mongoose.connect('mongodb+srv://poorvikams0606_db_user:poorvi0606@cluster0.svltfag.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
.then(()=>{
    console.log("Connected to the DB");
})
.catch((error)=>{
    console.log(error);

})
  app.get("/get",async(req,res)=>{
    try {
      const expenses=await Expense.find();
      res.json({expenses})
    } catch (error) {
      res.json({message:error.message})
    }
  })
 app.delete("/expense/:id",async(req,res)=>{
  try {
    const {id}=req.params;
    await Expense.findByIdAndDelete(id);
   res.json({  message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({message: error.message });
  }

 })

app.listen(PORT,()=>{
     console.log(`Listening on the port ${PORT}`);
})
app.post("/post",async(req,res)=>{
    try {
        const {title,amount}=req.body;
        const newExpense=new Expense({
            title,
            amount
        })
        await newExpense.save();
        res.json({message:"Expense created",expense:newExpense});
        
    } catch (error) {
     res.send({message:"Error creating Expense",error:error.message});   
    }
})


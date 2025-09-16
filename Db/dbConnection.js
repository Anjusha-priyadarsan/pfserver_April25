const mongoose=require('mongoose')

const connectionstring=process.env.CONNECTION_STRING

mongoose.connect(connectionstring).then(res=>{
    console.log("pfserver connected to mongoDB Atlas");
    
}).catch(err=>{
    console.log("connection failed!!");
    console.log(err);
    
    
})
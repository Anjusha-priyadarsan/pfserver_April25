const projects = require('../Model/projectModel')

exports.addProjectController = async (req, res) => {
    console.log("inside addprojectController");
    const userId = req.userId
    const { title, languages, github, website, overview } = req.body

    const projectImg = req.file.filename
    try {
        const existingProject = await projects.findOne({ github })
        if (existingProject) {
            res.status(406).json("Project already added...please add another one")

        }
        else {

            const newProject = new projects({ title, languages, github, website, overview, projectImg, userId })
            await newProject.save()
            res.status(200).json(newProject)

        }

    }
    catch (err) {
        res.status(401).json(err)
    }






    res.status(200).json("project added")


}

exports.HomeProjectsController=async(req,res)=>{
    console.log("inside homeperoject controller");

    try{

        const homeProjects=await projects.find().limit(3)
        res.status(200).json(homeProjects)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.AllProjectsController=async(req,res)=>{
    console.log("inside AllProjectsController ");

   const {search}= req.query
   console.log(search);
   

    try{

        const allProjects=await projects.find({languages:{$regex:search,$options:"i"}})
        res.status(200).json(allProjects)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.UserProjectsController=async(req,res)=>{
    console.log("inside UserProjectsController ");

    const userId=req.userId

    try{

        const userProjects=await projects.find({userId})
        res.status(200).json(userProjects)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}
exports.updateProjectController=async(req,res)=>{
    console.log("inside updateProjectController");
    const {id}=req.params
    const {title,languages,github,website,overview,projectImg}=req.body
    const uploadImg=req.file?req.file.filename:projectImg
    const userId=req.userId

    try{

        const updatedProject=await projects.findByIdAndUpdate({_id:id},{title,languages,github,website,overview,projectImg:uploadImg,userId},{new:true})
        await updatedProject.save()
        res.status(200).json(updatedProject)

    }
    catch(err){
        res.status(401).json(err)
    }



    
}
exports.deleteProjectController=async(req,res)=>{
    console.log("inside deleteProjectController");

    const {id}=req.params

    try{

        const deletedProject=await projects.findByIdAndDelete({_id:id})
        res.status(200).json(deletedProject)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}



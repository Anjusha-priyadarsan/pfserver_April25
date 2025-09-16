const express=require('express')
const userController=require('../controller/userController')
const projectController=require('../controller/projectController')
const jwtMiddileware=require('../miidileware/jwtMiddileware')
const multerMiddleware=require('../miidileware/multerMiddleware')
const router=new express.Router()

router.post('/register',userController.registerController)
router.post('/login',userController.loginController)
router.post('/add-project',jwtMiddileware,multerMiddleware.single('projectImg'),projectController.addProjectController)
router.get('/get-homeprojects',projectController.HomeProjectsController)
router.get('/get-allprojects',jwtMiddileware,projectController.AllProjectsController)

router.get('/get-userprojects',jwtMiddileware,projectController.UserProjectsController)
router.put('/edit/project/:id',jwtMiddileware,multerMiddleware.single('projectImg'),projectController.updateProjectController)
router.delete('/remove/project/:id',jwtMiddileware,projectController.deleteProjectController)
router.put('/edit/profile',jwtMiddileware,multerMiddleware.single('profilePic'),userController.editProfileController)

module.exports=router

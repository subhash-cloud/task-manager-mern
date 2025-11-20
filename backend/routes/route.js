const express=require("express");

const {find, findById,create, update, remove}=require("../controllers/controller");

const router=express.Router();

router.get("/",find);
router.get("/:id", findById);
router.post("/", create);
router.patch("/:id", update);
router.delete("/:id", remove);


module.exports=router;
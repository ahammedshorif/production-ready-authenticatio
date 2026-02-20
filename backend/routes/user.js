import express from "express";

const router = express.Router();

router.get("/test",(req,res)=>{
    console.log("hello /test");
    res.json({
        mes:"hello test"
    })
})

export default router;
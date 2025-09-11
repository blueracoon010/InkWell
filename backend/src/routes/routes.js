import express from "express"

const router= express.Router();

router.get("/", getAllLogs);

router.post("/",createLog);

router.put("/:id",updateLog);

router.delete("/:id",deleteLog);

export default router;

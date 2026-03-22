const router = require("express").Router()

const {
createEvent,
getEvents,
updateEvent,
deleteEvent
} = require("../controllers/eventController")
const { userAuth } = require("../middleware/auth")



router.post("/addevent",userAuth,createEvent)
router.get("/getevent",userAuth,getEvents)
router.put("/upevent/:id",userAuth,updateEvent)
router.delete("/delevent/:id",userAuth,deleteEvent)

module.exports = router
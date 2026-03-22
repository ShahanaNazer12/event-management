const { userAuth, userAuthorize } = require("../middleware/auth")

const router = require("express").Router()

const {getUsers,suspendUser} = require("../controllers/adminController")

// const {protect} = require("../middleware/authMiddleware")
// const {adminOnly} = require("../middleware/adminMiddleware")

router.get("/users",userAuth,userAuthorize,getUsers)
router.put("/suspend/:id",userAuth,userAuthorize,suspendUser)

module.exports = router
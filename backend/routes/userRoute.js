import express from "express"
// FIXED: Added .js extensions to imports
import { getCurrentUser, updateProfile, updatePassword, loginUser, registerUser } from "../controllers/userController.js"
import authMiddleware from "../middleware/auth.js"

const userRouter = express.Router()

// PUBLIC ROUTES
userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)

// PRIVATE ROUTES
userRouter.get('/me', authMiddleware, getCurrentUser)
userRouter.put('/profile', authMiddleware, updateProfile)
userRouter.put('/password', authMiddleware, updatePassword)

export default userRouter;
import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const userRouter = Router();
const userController = new UserController();

//Cria um usuário 
userRouter.post("/", userController.Create);

userRouter.put("/:id", authMiddleware, userController.Update)


// --- TODAS as rotas abaixo deste ponto estarão protegidas ---
userRouter.use(authMiddleware)

//Lista todos os usuários
userRouter.get("/", userController.getAll);

//Lista o usuário por id
userRouter.get("/:id", userController.getById);

//Atualiza um usuário
userRouter.put("/:id", userController.Update);

//Deleta um usuário
userRouter.delete("/:id", userController.Delete);


export default userRouter;
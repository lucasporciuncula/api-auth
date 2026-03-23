import { Router } from "express";
import { PostController } from "../controllers/post.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const postRouter = Router();
const postController = new PostController();


postRouter.use(authMiddleware)

//Lista todos os usuários
postRouter.get("/", postController.getAll);

//Lista o usuário por id
postRouter.get("/:id", postController.getById);

//Cria um post 
postRouter.post("/", postController.Create);

//Atualiza um usuário
postRouter.put("/:id", postController.Update);

//Deleta um usuário
postRouter.delete("/:id", postController.Delete);


export default postRouter;
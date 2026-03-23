import type { Request, Response } from "express";
import { UserService } from "../services/user.service.js";


const userService = new UserService();
export class UserController{


    //Lista todos os usuários
    async getAll(req: Request, res: Response) {
        try {
            const users = await userService.findAll();
            res.json(users);
        } catch (err) {
            res.status(500).json({ error: 'Erro ao buscar usuários'});
        }
    }

    //Lista um usuário por id
    async getById (req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const user = await userService.getById(id);

            if (!user){
                return res.status(404).json({ message: "Usuários não encontrado"});
            }
            res.json(user);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao buscar usuários' });
        }
    }

    //Cria um usuário
    async Create (req: Request, res: Response)  {
        try {
            const { name, email, password } = req.body;
            const user = await userService.Create(name, email, password);
            res.status(201).json(user);
        } catch (error) {
            res.status(400).json({ error: 'Erro ao cadastrar usuário' });
        }
    }

    //Atualiza um usuário
    async Update (req: Request, res: Response)  {
        try {
            const id = Number(req.params.id);
            const { name, email, password }= req.body;

            const user = await userService.Update(id, name, email, password);

            res.json(user);
        } catch (err) {
            res.status(500).json({ error: 'Erro ao atualizar usuários' });
        }
    }

    //Deleta um usuário
     async Delete(req: Request, res: Response)  {
        try {
            const id = Number(req.params.id);
            await userService.Delete(id);
            res.status(204).send();
        } catch (err) {
            res.status(500).json({ error: 'Erro ao deletar usuários'});
        }
    }
};
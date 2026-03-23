import type { Request, Response } from "express";
import { PostService } from "../services/post.service.js";



const postService = new PostService();
export class PostController{

    //Lista todos os posts
        async getAll(req: Request, res: Response) {
            try {
                const posts = await postService.findByAuthor(Number(req.user));
                res.json(posts);
            } catch (err) {
                res.status(500).json({ error: 'Erro ao buscar post'});
            }
        }



    //Lista um post por id
        async getById (req: Request, res: Response) {
            try {
                const id = Number(req.params.id);
                const post = await postService.getById(id);
    
                if (!post){
                    return res.status(404).json({ message: "Post não encontrado"});
                }
                res.json(post);
            } catch (error) {
                res.status(500).json({ error: 'Erro ao buscar posts' });
            }
        }

    
    //Cria um usuário
        async Create (req: Request, res: Response)  {
            try {
                const { title, content } = req.body;
                
                const authorId = req.user
                console.log("autor: "+authorId)
                const post = await postService.Create( { title, content, authorId });
                res.status(201).json(post);
            } catch (error) {
                res.status(400).json({ error: 'Erro ao cadastrar post' });
            }
        }


    //Atualiza um usuário
        async Update (req: Request, res: Response)  {
            try {
                const id = Number(req.params.id);

                const { title, content} = req.body;
                const authorId = req.user

                const post = await postService.Update(id, title, content, authorId);
    
                res.json(post);
            } catch (err) {
                res.status(500).json({ error: 'Erro ao atualizar post' });
            }
        }


    //Deleta um usuário
         async Delete(req: Request, res: Response)  {
            try {
                const id = Number(req.params.id);
                await postService.Delete(id);
                res.status(204).send();
            } catch (err) {
                res.status(500).json({ error: 'Erro ao deletar post'});
            }
        }
};
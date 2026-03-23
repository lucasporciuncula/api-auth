import { prisma } from "../lib/prisma.js";



export class PostService{


    //Lista todos os usuários
    async findAll(){
        return prisma.post.findMany({ orderBy: { id: "asc"}});
    }

    async findByAuthor(authorId: number){
        return prisma.post.findMany({ where: { authorId }});
    }

    //Lista um usuário por id
    async getById(id: number){
        return prisma.post.findUnique({ where: { id } });
    }

    //Cria um usuário
        async Create( data: { title: string, content: string, authorId: number }){
            
            return await prisma.post.create({ data });
        }


    //Atualiza um usuário
    async Update(id: number, title: string, content: string, authorId: number ){
        return prisma.post.update({
                where: { id },
                data: { title, content, authorId }
            });
    }


    //Deleta um usuário
    async Delete(id: number){
        return prisma.post.delete({ where: { id }});
    }
};
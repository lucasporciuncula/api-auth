import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt"


export class UserService{

    //Lista todos os usuários
    async findAll(){
        return prisma.user.findMany({ orderBy: { id: "asc"}});
    }

    //Lista um usuário por id
    async getById(id: number){
        return prisma.user.findUnique({ where: { id } });
    }

    async getByEmail(email: string){
        return prisma.user.findUnique({ where: { email } });
    }

    //Cria um usuário
    async Create(name: string, email: string, password: string){

        const passwordHash = await bcrypt.hash(password, 10)

        return await prisma.user.create({ data: { name, email, password: passwordHash } });
    }

    //Atualiza um usuário
    async Update(id: number, name: string, email: string, password: string ){
        return prisma.user.update({
                where: { id },
                data: { name, email, password }
            });
    }

    //Deleta um usuário
    async Delete(id: number){
        return prisma.user.delete({ where: { id }});
    }
};
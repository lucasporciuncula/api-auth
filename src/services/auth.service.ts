import { UserService } from "./user.service.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const userService = new UserService()

export class AuthService{

    async authenticate(jwtSecret: string, email: string, password: string){
        const user = await userService.getByEmail(email)

        if (!user) {
            const err = new Error("Credenciais inválidas")
            err.status = 401
            throw err
        }

        
        const validPassword = await bcrypt.compare( password, user.password )

        if (!validPassword) {
            const err = new Error("Credenciais inválidas")
            err.status = 401
            throw err
        }
    
        //Criar Secret no .env
        const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, {
            expiresIn: "1h",
        })

        return {
            token,
            user: { id: user.id, name: user.name, email: user.email },
        }
    }
}
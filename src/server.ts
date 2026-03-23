import express from "express";
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import postRouter from "./routes/post.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

//Verificar o sistema
app.get('/health', (req,res) => {
    res.json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

app.use(express.json());

//
app.use('/users', userRouter);

app.use("/auth", authRouter);

app.use("/posts", postRouter)

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
import { Request, Response } from "express";


export function getDemandaPorId(req: Request, res: Response){
    const id = Number(req.params.id);

    if (!id){
        return res.status(404).json({mensagem: "Demanda não encontrada!"});
    }
}
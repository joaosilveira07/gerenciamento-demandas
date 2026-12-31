import { Request, Response } from "express";
import { demandas, comentarios, Comentario } from "../data/dados";


export function getDemandaPorId(req: Request, res: Response){
    const id = Number(req.params.id);
    
    if (isNaN(id)) {
        return res.status(400).json({mensagem: "O ID da demanda deve ser um número."});
    }

    const demanda = demandas.find((item) => item.id === id);

    if (!demanda){
        return res.status(404).json({mensagem: "Demanda não encontrada!"});
    }

    return res.status(200).json(demanda);

}

export function getComentariosDemanda(req:Request, res:Response){
    const id = Number(req.params.id);

    if (isNaN(id)){
        return res.status(400).json({mensagem: "O ID da demanda deve ser um número."});
    }
    
    const demanda = demandas.find((item) => item.id === id);

    if (!demanda){
        return res.status(404).json({mensagem: "Demanda não encontrada!"});
    }

    const comentariosDemanda = comentarios.filter((item) => item.demandaId === id);

    return res.status(200).json(comentariosDemanda);
}

export function postComentarioDemanda(req:Request, res:Response){
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({mensagem: "O ID da demanda deve ser um número."});
    }

    const demanda = demandas.find((item) => item.id === id);

    if (!demanda){
        return res.status(404).json({mensagem: "Demanda não encontrada!"});
    }

    const {usuarioId, texto} = req.body;

    if (!usuarioId) {
        return res.status(400).json({mensagem: "O ID do usuário responsável por fazer o comentário é obrigatório."});
    }

    if (isNaN(usuarioId)) {
        return res.status(400).json({mensagem: "O ID do usuário deve ser um número."})
    }
    
    if (!texto) {
        return res.status(400).json({mensagem: "O texto do comentário é obrigatório!"});
    }

    if (!texto.trim()) {
        return res.status(400).json({mensagem: "O texto não pode ser vazio."});
    }

    const idComentario = comentarios.length + 1;

    const comentario:Comentario = {
        id: idComentario, demandaId: id, usuarioId: usuarioId, texto: texto, dataCriacao: new Date()
    };

    comentarios.push(comentario);

    return res.status(201).json(comentario);
}
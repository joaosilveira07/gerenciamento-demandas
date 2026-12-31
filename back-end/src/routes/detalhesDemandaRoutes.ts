import { Router } from "express";
import {getDemandaPorId, getComentariosDemanda, postComentarioDemanda} from "../controllers/detalhesController";

const router = Router();

router.get("/demandas/:id", getDemandaPorId);
router.get("/demandas/:id/comentarios", getComentariosDemanda);
router.post("/demandas/:id/comentarios", postComentarioDemanda);

export default router;
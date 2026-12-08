export type StatusDemanda = "Aberta" | "Em andamento" | "Em Revisão" | "Concluída" | "Cancelada";
export type TipoDemanda = "Defeito" | "Tarefa" | "Melhoria" | "Documentação";
export type PrioridadeDemanda = "Crítica" | "Alta" | "Média" | "Baixa";
export type PerfilUsuario = "Administrador" | "Líder de Projeto" | "Membro da Equipe";

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    senha: string;
    perfil: PerfilUsuario;
}

export interface Projeto {
    id: number;
    nome: string;
    descricao: string;
}

export interface Demanda {
    id: number;
    titulo: string;
    descricao: string;
    tipo: TipoDemanda;
    prioridade: PrioridadeDemanda;
    status: StatusDemanda;
    projetoId: number;
    responsavelId?: number;
    dataCriacao: Date;
    prazoFinalizacao: Date;
    dataUltimaAtualizacao: Date;
}

export interface Comentario {
    id: number;
    demandaId: number;
    usuarioId: number;
    texto: string;
    dataCriacao: Date;
}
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

export const usuarios:Usuario[] = [
    {
        id: 1, nome: "João", email: "joaozinho@gmail.com", senha: "123456", perfil: "Administrador"
    },

    {
        id: 2, nome: "Maria", email: "mariazinha@gmail.com", senha: "123456", perfil: "Líder de Projeto"
    },

    {
        id: 3, nome: "José", email: "josezinho@gmail.com", senha: "123456", perfil: "Membro da Equipe"
    }
];

export const projetos:Projeto[] = [
    {
        id: 1, nome: "Banco Digital", descricao: "Descrição do Banco Digital"
    },

    {
        id: 2, nome: "Biblioteca", descricao: "Descrição da Biblioteca"
    },

    {
        id: 3, nome: "Gestão Financeira", descricao: "Descrição da Gestão Financeira"
    }
];

export let demandas:Demanda[] = [
    {
        id: 1, titulo: "Consertar tela de login", descricao: "Consertar bug em que cadastro do usuário não é salvo", tipo: "Defeito", 
        prioridade: "Alta", status: "Em andamento", projetoId: 3, responsavelId: 1, dataCriacao: new Date(), prazoFinalizacao: new Date("2027-03-15T00:00:00-03:00"), dataUltimaAtualizacao: new Date()
    },

    {
        id: 2, titulo: "Fazer cadastro de livros", descricao: "Fazer a tela e API do cadastro de livros", tipo: "Tarefa", 
        prioridade: "Crítica", status: "Em Revisão", projetoId: 2, dataCriacao: new Date(), prazoFinalizacao: new Date("2027-01-12T00:00:00-03:00"), dataUltimaAtualizacao: new Date()
    },

    {
        id: 3, titulo: "Documentar código do projeto", descricao: "Criar documentação explicativa do código", tipo: "Documentação", 
        prioridade: "Baixa", status: "Aberta", projetoId: 1, responsavelId: 2, dataCriacao: new Date(), prazoFinalizacao: new Date("2027-06-24T00:00:00-03:00"), dataUltimaAtualizacao: new Date()
    },

    {
        id: 4, titulo: "Corrigir bug na classe Cliente", descricao: "Consertar bug na classe cliente", tipo: "Melhoria", 
        prioridade: "Média", status: "Cancelada", projetoId: 1, responsavelId: 3, dataCriacao: new Date(), prazoFinalizacao: new Date("2027-04-13T00:00:00-03:00"), dataUltimaAtualizacao: new Date()
    },

    {
        id: 5, titulo: "Fazer rota PUT de livros", descricao: "Criar uma rota PUT para o projeto Biblioteca", tipo: "Tarefa", 
        prioridade: "Média", status: "Concluída", projetoId: 2, responsavelId: 1, dataCriacao: new Date(), prazoFinalizacao: new Date("2027-02-05T00:00:00-03:00"), dataUltimaAtualizacao: new Date()
    }
];

export const comentarios: Comentario[] = [
    {
        id: 1, demandaId: 1, usuarioId: 3, texto: "Causa identificada, próximo passo é subir para o git.", dataCriacao: new Date()
    },
    {
        id: 2, demandaId: 5, usuarioId: 2, texto: "Rota já foi feita, favor mover status da demanda para concluído", dataCriacao: new Date()
    },
    {
        id: 3, demandaId: 4, usuarioId: 1, texto: "Comentário teste teste teste testando...", dataCriacao: new Date()
    },
        {
        id: 4, demandaId: 4, usuarioId: 1, texto: "Comentário teste teste teste testando... parte2", dataCriacao: new Date()
    }
];
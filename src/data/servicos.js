import {
    FaHardHat,
    FaCalendarAlt,
    FaMoneyBillWave,
    FaUsers,
    FaClipboardCheck
} from "react-icons/fa";

export const SERVICOS = [
    {
        id: 1,
        titulo: "Gerenciamento de obras",
        descricao:
            "Coordenação completa de todas as etapas do projeto, da pré-obra à entrega final.",
        icone: FaHardHat,
    },
    {
        id: 2,
        titulo: "Planejamento e cronograma",
        descricao:
            "Elaboração de cronograma físico-financeiro, com fases e marcos bem definidos.",
        icone: FaCalendarAlt,
    },
    {
        id: 3,
        titulo: "Controle de custos e orçamento",
        descricao:
            "Gestão financeira da obra com acompanhamento contínuo e controle dos investimentos.",
        icone: FaMoneyBillWave,
    },
    {
        id: 4,
        titulo: "Coordenação de fornecedores",
        descricao:
            "Seleção, negociação e gestão de fornecedores e prestadores de serviço.",
        icone: FaUsers,
    },
    {
        id: 5,
        titulo: "Acompanhamento técnico",
        descricao:
            "Visitas e relatórios periódicos com análise de qualidade e conformidade.",
        icone: FaClipboardCheck,
    },
];
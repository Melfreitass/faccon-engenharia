
import {
    FaHardHat,
    FaCalendarAlt,
    FaTruck,
    FaClipboardCheck
} from "react-icons/fa";

export const SERVICOS = [
    {
        id: 1,
        titulo: "Gestão integral da obra",
        descricao:
            "Coordenação das etapas da sua obra, até a entrega final.",
        icone: FaHardHat,
    },
    {
        id: 2,
        titulo: "Planejamento e cronograma",
        descricao:
            "Cronograma físico-financeiro com fases da obra, prazos e marcos bem definidos, com visibilidade dos gastos e prevenção de desperdícios.",
        icone: FaCalendarAlt,
    },
    {
        id: 3,
        titulo: "Suprimentos e fornecedores",
        descricao:
            "Cotação, negociação e gestão de fornecedores, prestadores de serviço e contratos.",
        icone: FaTruck,
    },
    {
        id: 4,
        titulo: "Acompanhamento técnico de engenheiro",
        descricao:
            "Visitas e relatórios periódicos sobre qualidade, conformidade e andamento da obra.",
        icone: FaClipboardCheck,
    },
];

import { Colaborador } from "@/data/colaboradores";

export function calcularTotalAtivos(
  colaboradores: Colaborador[]
) {
  return colaboradores.filter(
    (c) => c.status === "Ativo"
  ).length;
}

export function calcularTotalInativos(
  colaboradores: Colaborador[]
) {
  return colaboradores.filter(
    (c) => c.status === "Inativo"
  ).length;
}

export function calcularMediaSalarial(
  colaboradores: Colaborador[]
) {
  const ativos = colaboradores.filter(
    (c) => c.status === "Ativo"
  );

  const total = ativos.reduce(
    (acc, curr) => acc + curr.salario,
    0
  );

  return ativos.length > 0
    ? total / ativos.length
    : 0;
}

export function calcularFolhaSalarial(
  colaboradores: Colaborador[]
) {
  return colaboradores
    .filter((c) => c.status === "Ativo")
    .reduce(
      (acc, curr) => acc + curr.salario,
      0
    );
}

export function calcularTotalFaltas(
  colaboradores: Colaborador[]
) {
  return colaboradores.reduce(
    (acc, curr) => acc + curr.faltasMes,
    0
  );
}

export function calcularTurnover(
  colaboradores: Colaborador[]
) {
  const total = colaboradores.length;

  const inativos = colaboradores.filter(
    (c) => c.status === "Inativo"
  ).length;

  return total > 0
    ? (inativos / total) * 100
    : 0;
}

/**
 * Admissões realizadas nos últimos 12 meses.
 */
export function calcularAdmissoesUltimos12Meses(
  colaboradores: Colaborador[]
) {
  const hoje = new Date();

  const inicioPeriodo = new Date(
    hoje.getFullYear(),
    hoje.getMonth() - 11,
    1
  );

  return colaboradores.filter((c) => {
    const admissao = new Date(c.dataAdmissao);

    return (
      admissao >= inicioPeriodo &&
      admissao <= hoje
    );
  }).length;
}

/**
 * Desligamentos realizados nos últimos 12 meses.
 */
export function calcularDesligamentosUltimos12Meses(
  colaboradores: Colaborador[]
) {
  const hoje = new Date();

  const inicioPeriodo = new Date(
    hoje.getFullYear(),
    hoje.getMonth() - 11,
    1
  );

  return colaboradores.filter((c) => {
    if (!c.dataDemissao) {
      return false;
    }

    const desligamento = new Date(
      c.dataDemissao
    );

    return (
      desligamento >= inicioPeriodo &&
      desligamento <= hoje
    );
  }).length;
}

export function agruparPorDepartamento(
  colaboradores: Colaborador[]
) {
  const mapa: Record<string, number> = {};

  colaboradores.forEach((c) => {
    if (c.status === "Ativo") {
      mapa[c.departamento] =
        (mapa[c.departamento] || 0) + 1;
    }
  });

  return Object.entries(mapa)
    .map(([departamento, total]) => ({
      departamento,
      total,
    }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Retorna as admissões dos últimos 12 meses,
 * incluindo meses que não tiveram nenhuma admissão.
 */
export function agruparAdmissoesPorMes(
  colaboradores: Colaborador[]
) {
  const hoje = new Date();

  const meses: {
    chave: string;
    mes: string;
    total: number;
  }[] = [];

  for (let i = 11; i >= 0; i--) {
    const data = new Date(
      hoje.getFullYear(),
      hoje.getMonth() - i,
      1
    );

    const chave = `${data.getFullYear()}-${String(
      data.getMonth() + 1
    ).padStart(2, "0")}`;

    meses.push({
      chave,
      mes: data.toLocaleString("pt-BR", {
        month: "short",
      }),
      total: 0,
    });
  }

  colaboradores.forEach((colaborador) => {
    const admissao = new Date(
      colaborador.dataAdmissao
    );

    const chave = `${admissao.getFullYear()}-${String(
      admissao.getMonth() + 1
    ).padStart(2, "0")}`;

    const mes = meses.find(
      (item) => item.chave === chave
    );

    if (mes) {
      mes.total++;
    }
  });

  return meses.map((item) => ({
    mes: item.mes,
    total: item.total,
  }));
}

export function agruparFaltasPorDepartamento(
  colaboradores: Colaborador[]
) {
  const mapa: Record<string, number> = {};

  colaboradores.forEach((c) => {
    mapa[c.departamento] =
      (mapa[c.departamento] || 0) +
      c.faltasMes;
  });

  return Object.entries(mapa)
    .map(([departamento, faltas]) => ({
      departamento,
      faltas,
    }))
    .sort((a, b) => b.faltas - a.faltas);
}

export function calcularMaiorSalario(
  colaboradores: Colaborador[]
) {
  const ativos = colaboradores.filter(
    (c) => c.status === "Ativo"
  );

  if (ativos.length === 0) {
    return 0;
  }

  return Math.max(
    ...ativos.map((c) => c.salario)
  );
}

export function calcularMenorSalario(
  colaboradores: Colaborador[]
) {
  const ativos = colaboradores.filter(
    (c) => c.status === "Ativo"
  );

  if (ativos.length === 0) {
    return 0;
  }

  return Math.min(
    ...ativos.map((c) => c.salario)
  );
}
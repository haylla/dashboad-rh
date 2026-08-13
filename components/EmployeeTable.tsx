"use client";

import { useMemo, useState } from "react";
import { Colaborador } from "@/data/colaboradores";

interface Props {
  data: Colaborador[];
}

export default function EmployeeTable({ data }: Props) {
  const [busca, setBusca] = useState("");
  const [departamento, setDepartamento] = useState("Todos");
  const [status, setStatus] = useState("Todos");

  const departamentos = [
    "Todos",
    ...Array.from(
      new Set(data.map((colaborador) => colaborador.departamento))
    ),
  ];

  const colaboradoresFiltrados = useMemo(() => {
    return data.filter((colaborador) => {
      const correspondeBusca =
        colaborador.nome
          .toLowerCase()
          .includes(busca.toLowerCase());

      const correspondeDepartamento =
        departamento === "Todos" ||
        colaborador.departamento === departamento;

      const correspondeStatus =
        status === "Todos" ||
        colaborador.status === status;

      return (
        correspondeBusca &&
        correspondeDepartamento &&
        correspondeStatus
      );
    });
  }, [data, busca, departamento, status]);

  function formatarSalario(salario: number) {
    return salario.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR");
  }

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Cabeçalho */}
      <div className="border-b border-slate-200 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Colaboradores
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Consulte e filtre os colaboradores cadastrados.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {colaboradoresFiltrados.length} registros
          </span>
        </div>

        {/* Filtros */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            type="text"
            placeholder="Pesquisar colaborador..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <select
            value={departamento}
            onChange={(e) => setDepartamento(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            {departamentos.map((item) => (
              <option key={item} value={item}>
                {item === "Todos"
                  ? "Todos os departamentos"
                  : item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="Todos">Todos os status</option>
            <option value="Ativo">Ativos</option>
            <option value="Inativo">Inativos</option>
          </select>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50">
            <tr className="border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Colaborador
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Departamento
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Salário
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Admissão
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Faltas
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {colaboradoresFiltrados.map((colaborador) => (
              <tr
                key={colaborador.id}
                className="border-b border-slate-100 transition hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">
                    {colaborador.nome}
                  </div>

                  <div className="text-xs text-slate-400">
                    ID #{colaborador.id}
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {colaborador.departamento}
                </td>

                <td className="px-6 py-4 text-sm font-medium text-slate-700">
                  {formatarSalario(colaborador.salario)}
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {formatarData(colaborador.dataAdmissao)}
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {colaborador.faltasMes}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      colaborador.status === "Ativo"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {colaborador.status}
                  </span>
                </td>
              </tr>
            ))}

            {colaboradoresFiltrados.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-sm text-slate-500"
                >
                  Nenhum colaborador encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
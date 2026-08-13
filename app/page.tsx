"use client";

import { useState } from "react";
import { colaboradores } from "@/data/colaboradores";
import {
  calcularTotalAtivos,
  calcularTotalInativos,
  calcularMediaSalarial,
  calcularTurnover,
  calcularFolhaSalarial,
  calcularTotalFaltas,
  calcularAdmissoesUltimos12Meses,
  calcularDesligamentosUltimos12Meses,
  agruparPorDepartamento,
  agruparAdmissoesPorMes,
  agruparFaltasPorDepartamento,
} from "@/lib/indicadores";

import KpiCard from "@/components/KpiCard";
import DepartmentChart from "@/components/DepartmentChart";
import HiringChart from "@/components/HiringChart";
import AbsenceChart from "@/components/AbsenceChart";
import EmployeeTable from "@/components/EmployeeTable";

export default function Home() {
  const [departamentoSelecionado, setDepartamentoSelecionado] =
    useState<string>("Todos");

  const departamentos = [
    "Todos",
    ...new Set(colaboradores.map((c) => c.departamento)),
  ];

  const colaboradoresFiltrados =
    departamentoSelecionado === "Todos"
      ? colaboradores
      : colaboradores.filter(
          (c) => c.departamento === departamentoSelecionado
        );

const totalAtivos =
  calcularTotalAtivos(colaboradoresFiltrados);

const totalInativos =
  calcularTotalInativos(colaboradoresFiltrados);

const mediaSalarial =
  calcularMediaSalarial(colaboradoresFiltrados);

const turnover =
  calcularTurnover(colaboradoresFiltrados);

const folhaSalarial =
  calcularFolhaSalarial(colaboradoresFiltrados);

const totalFaltas =
  calcularTotalFaltas(colaboradoresFiltrados);

const totalAdmissoes =
  calcularAdmissoesUltimos12Meses(
    colaboradoresFiltrados
  );

const totalDesligamentos =
  calcularDesligamentosUltimos12Meses(
    colaboradoresFiltrados
  );

const dadosDepartamento =
  agruparPorDepartamento(colaboradoresFiltrados);

const dadosAdmissoes =
  agruparAdmissoesPorMes(colaboradoresFiltrados);

const dadosFaltas =
  agruparFaltasPorDepartamento(
    colaboradoresFiltrados
  );

  const totalDepartamentos =
    departamentoSelecionado === "Todos"
      ? departamentos.length - 1
      : 1;


  return (
    <main className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">
                Recursos Humanos
              </p>

              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                Dashboard de RH
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Indicadores estratégicos de Recursos Humanos
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="departamento"
                className="text-sm font-medium text-slate-600"
              >
                Departamento
              </label>

              <select
                id="departamento"
                value={departamentoSelecionado}
                onChange={(e) =>
                  setDepartamentoSelecionado(e.target.value)
                }
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {departamentos.map((departamento) => (
                  <option key={departamento} value={departamento}>
                    {departamento}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Conteúdo */}
      <section className="mx-auto max-w-7xl px-6 py-8">

        {/* KPIs */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <KpiCard
            titulo="Colaboradores Ativos"
            valor={totalAtivos}
          />

          <KpiCard
            titulo="Média Salarial"
            valor={`R$ ${mediaSalarial.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`}
          />

          <KpiCard
            titulo="Turnover"
            valor={`${turnover.toFixed(1)}%`}
          />

          <KpiCard
            titulo="Departamentos"
            valor={totalDepartamentos}
          />

          <KpiCard
            titulo="Admissões"
            valor={totalAdmissoes}
          />

          <KpiCard
            titulo="Faltas no Mês"
            valor={totalFaltas}
          />
        </div>

        {/* Gráficos */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DepartmentChart data={dadosDepartamento} />

          <HiringChart data={dadosAdmissoes} />
            
          <div className="lg:col-span-2">
          <AbsenceChart data={dadosFaltas} />
        </div>
        </div>
        <EmployeeTable data={colaboradoresFiltrados} />
        {/* Rodapé do dashboard */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">
                Visão geral
              </h2>

              <p className="text-sm text-slate-500">
                Dados apresentados de acordo com o filtro selecionado.
              </p>
            </div>

            <span className="text-xs text-slate-400">
              Atualizado agora
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
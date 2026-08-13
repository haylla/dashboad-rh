interface KpiCardProps {
  titulo: string;
  valor: string | number;
}

export default function KpiCard({
  titulo,
  valor,
}: KpiCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium text-slate-500">
        {titulo}
      </p>

      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
        {valor}
      </p>
    </div>
  );
}
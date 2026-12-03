import { neon } from "@neondatabase/serverless";
import AddAcronymForm from "./AddAcronymForm";

interface Acronym {
  id: string;
  acronym: string;
  expansion: string;
  year: number;
  description: string;
}

export default async function Home() {
  const sql = neon(process.env.DATABASE_URL!);
  const acronyms = (await sql`
    select id, acronym, expansion, year, description
    from acronyms
    order by created_at desc, acronym asc
  `) as Acronym[];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Recursive Acronym Dictionary
          </h1>
          <p className="text-slate-600">
            A curated list of self-referential acronyms.
          </p>
        </header>

        <AddAcronymForm />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {acronyms.map((item) => (
            <article
              key={item.id}
              className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm"
            >
              <div className="flex justify-between items-center mb-1">
                <h2 className="text-xl font-bold">{item.acronym}</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {item.year}
                </span>
              </div>
              <p className="font-mono text-indigo-600 font-medium mb-2">
                {item.expansion}
              </p>
              <p className="text-sm text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

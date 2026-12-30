import { useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import { ctcTable, rolesTable } from '../data/careersSalaryData.js';

export default function CareersSalaryPage() {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const filteredRoles = rolesTable.rows.filter((row) => {
    if (!trimmed) return true;
    return row.cells.some((cell) => cell.text.toLowerCase().includes(trimmed));
  });

  return (
    <>
      <section className="flex flex-col gap-gutter-sm max-w-3xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Careers &amp; Salary
        </h2>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Salary Reality
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant tabular-nums text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                Fresher job distribution (foundit, July 2026):
              </span>{' '}
              below ₹3 LPA: 24% | ₹3–5 LPA: 41% | ₹5–8 LPA: 23% | ₹8–12 LPA: 9% | above ₹12 LPA: 3%
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant tabular-nums text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                B.Tech median (Deloitte, Aug 2026):
              </span>{' '}
              ₹18.7 LPA at Top-10 institutes; ₹5.75 LPA at Tier-3 colleges.
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          CTC vs Monthly In-Hand (New Tax Regime, FY 2025–26 &amp; 2026–27)
        </h2>

        <DataTable
          headers={ctcTable.headers}
          rows={ctcTable.rows}
          tableClassName="w-full min-w-[760px] border-collapse text-left"
          theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
          rowClassName=""
        />

        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-variant"
        >
          Basic = 40% of fixed CTC; Gratuity = 4.81% of basic; Professional Tax = ₹200/month. ESOPs, joining bonuses and variable pay are excluded from monthly figures.
        </p>
      </section>

      <section className="flex flex-col gap-gutter-md pt-gutter-md">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg text-light-on-surface"
          >
            Career Roles
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant"
          >
            Salaries are ₹ lakh per year (India, 2025–26).
          </p>
        </div>

        <div className="flex items-center">
          <input
            id="roles-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or skill..."
            aria-label="Search career roles"
            className="w-full max-w-sm rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <DataTable
          headers={rolesTable.headers}
          rows={filteredRoles}
          tbodyId="roles-tbody"
          tableClassName="w-full min-w-[760px] border-collapse text-left"
          theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
          rowClassName=""
        />

        <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant tabular-nums text-pretty"
          >
            <span className="font-label text-label-lg text-light-on-surface">
              Entrepreneur &amp; Startup Founder
            </span>{' '}
            (indicative and not guaranteed): Bootstrapped ₹0–12L cash + equity; Seed ₹25–40L median cash; Series A ₹45–75L; Series B+ ₹80L–2.5 Cr.
          </p>
        </div>
      </section>
    </>
  );
}

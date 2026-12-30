import { useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import {
  collegesTable,
  costTierTable,
  examOptions,
  typeOptions,
} from '../data/collegesFeesData.js';

export default function CollegesFeesPage() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedExam, setSelectedExam] = useState('all');

  const filteredRows = collegesTable.rows.filter((row) => {
    const matchesType = selectedType === 'all' || row.dataType === selectedType;
    const matchesExam = selectedExam === 'all' || row.dataExam === selectedExam;
    return matchesType && matchesExam;
  });

  return (
    <>
      <section className="flex flex-col gap-gutter-sm max-w-3xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Colleges &amp; Fees
        </h2>
        <p
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-variant text-pretty"
        >
          CSE-specific placement data is separated from overall institute data. Where CSE figures are not officially published, they are marked &quot;Not publicly disclosed&quot;.
        </p>
      </section>

      <section aria-label="Filter colleges" className="flex flex-wrap items-end gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="filter-type"
            data-design-text-token="label-md"
            className="font-label text-label-md text-light-on-surface"
          >
            Type
          </label>
          <select
            id="filter-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm pr-gutter-xl font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            {typeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="filter-exam"
            data-design-text-token="label-md"
            className="font-label text-label-md text-light-on-surface"
          >
            Exam
          </label>
          <select
            id="filter-exam"
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm pr-gutter-xl font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          >
            {examOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <DataTable
        headers={collegesTable.headers}
        rows={filteredRows}
        tbodyId="colleges-tbody"
        tableClassName="w-full min-w-[960px] border-collapse text-left"
        theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
        rowClassName=""
      />

      <section className="flex flex-col gap-gutter-md pt-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          4-Year Cost by Institution Tier
        </h2>
        <DataTable
          headers={costTierTable.headers}
          rows={costTierTable.rows}
          tableClassName="w-full min-w-[880px] border-collapse text-left"
          theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
          rowClassName=""
        />
      </section>

      <section className="flex flex-col gap-gutter-md pt-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Return on Investment
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                High ROI (payback under 1.5 years):
              </span>{' '}
              IITs, Top NITs, Jadavpur University, VJTI, COEP, IIIT-Allahabad.
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                Moderate ROI (payback 2–3.5 years):
              </span>{' '}
              BITS Pilani, IIIT Hyderabad, IIIT Bangalore, DTU, VIT Cat 1–2, RVCE COMEDK.
            </p>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              <span className="font-label text-label-lg text-light-on-surface">
                Low / Risky ROI (payback 5–8+ years):
              </span>{' '}
              High-fee private colleges (₹20L–₹30L total cost, or management quota ₹40L–₹75L) where median CSE placements are ₹4L–₹6L per year.
            </p>
          </div>
        </div>

        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-variant"
        >
          Placements and salaries are never guaranteed.
        </p>
      </section>
    </>
  );
}

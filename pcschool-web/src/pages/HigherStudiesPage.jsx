import { useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import { abroadCountries, indiaPathwaysTable } from '../data/higherStudiesData.js';

export default function HigherStudiesPage() {
  const [region, setRegion] = useState('india');

  return (
    <>
      <section className="flex flex-col gap-gutter-md">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg text-light-on-surface"
        >
          Higher Studies
        </h2>

        <div
          role="tablist"
          aria-label="Higher studies region"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          <button
            role="tab"
            id="subtab-india"
            aria-selected={region === 'india'}
            aria-controls="subpanel-india"
            type="button"
            onClick={() => setRegion('india')}
            className={`rounded-md border px-gutter-md py-gutter-sm font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change ${
              region === 'india'
                ? 'border-light-primary bg-light-primary text-light-on-primary'
                : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            <span data-design-text-token="label-lg">India</span>
          </button>
          <button
            role="tab"
            id="subtab-abroad"
            aria-selected={region === 'abroad'}
            aria-controls="subpanel-abroad"
            type="button"
            onClick={() => setRegion('abroad')}
            className={`rounded-md border px-gutter-md py-gutter-sm font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change ${
              region === 'abroad'
                ? 'border-light-primary bg-light-primary text-light-on-primary'
                : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            <span data-design-text-token="label-lg">Abroad</span>
          </button>
        </div>
      </section>

      <div
        role="tabpanel"
        id="subpanel-india"
        aria-labelledby="subtab-india"
        hidden={region !== 'india'}
      >
        <DataTable
          headers={indiaPathwaysTable.headers}
          rows={indiaPathwaysTable.rows}
          tableClassName="w-full min-w-[760px] border-collapse text-left"
          theadClassName="bg-light-surface-container-low border-b border-light-outline-variant"
          rowClassName=""
        />
      </div>

      <div
        role="tabpanel"
        id="subpanel-abroad"
        aria-labelledby="subtab-abroad"
        className="flex flex-col gap-gutter-lg"
        hidden={region !== 'abroad'}
      >
        <p
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-3xl"
        >
          Note: Immigration rules change frequently. Verify on official websites. INR values use Dec 22, 2026 exchange rates.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {abroadCountries.map((item) => (
            <article
              key={item.country}
              className="flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface p-gutter-md"
            >
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                {item.country}
              </h3>
              <div dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

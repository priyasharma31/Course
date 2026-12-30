export default function DataTable({
  headers,
  rows,
  tableClassName = 'w-full min-w-[640px] border-collapse text-left',
  theadClassName = 'border-b border-light-outline-variant bg-light-surface-container-low',
  tbodyClassName = 'divide-y divide-light-outline-variant',
  tbodyId,
  rowClassName = 'hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change',
}) {
  return (
    <div
      data-component-id="table-standard"
      data-component-type="table"
      data-component-variant="standard"
      className="w-full overflow-x-auto rounded-md border border-light-outline-variant bg-light-surface"
    >
      <table className={tableClassName}>
        <thead className={theadClassName}>
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                scope="col"
                className={
                  header.className ||
                  'px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant'
                }
              >
                <span data-design-text-token="label-md">{header.text}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody id={tbodyId} className={tbodyClassName}>
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className={rowClassName}>
              {row.cells.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={
                    cell.className ||
                    'px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface'
                  }
                >
                  {cell.token ? (
                    <span data-design-text-token={cell.token}>{cell.text}</span>
                  ) : (
                    cell.text
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

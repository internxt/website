import { Check } from '@phosphor-icons/react';
import { CloudPartnerText, PartnerLevelCell } from '@/assets/types/cloud-partner';

interface PartnerLevelsSectionProps {
  textContent: CloudPartnerText['PartnerLevelsSection'];
}

export default function PartnerLevelsSection({ textContent }: Readonly<PartnerLevelsSectionProps>): JSX.Element {
  const { columns, rows } = textContent;
  const renderCell = (value: PartnerLevelCell) => {
    if (value === true) return <span className="flex items-center gap-2"><Check size={20} weight="bold" className="shrink-0 text-primary" />{textContent.included}</span>;
    if (value === false) return <span className="text-gray-55">{textContent.notIncluded}</span>;
    return value;
  };

  return (
    <section className="flex w-full flex-col items-center gap-8 bg-neutral-17 px-5 py-10 lg:gap-16 lg:px-10 lg:py-20 xl:px-32 3xl:px-80">
      <div className="flex w-full max-w-[1000px] flex-col gap-6 lg:items-center lg:text-center">
        <h2 className="text-30 font-bold leading-tight text-gray-95 lg:text-3xl">{textContent.title}</h2>
        <p className="text-base font-normal leading-tight text-gray-55 lg:text-xl">{textContent.description}</p>
      </div>

      <div className="flex w-full flex-col gap-4 lg:hidden">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-white p-4">
            <p className="text-lg font-medium text-gray-100">{columns.registered.title}</p>
            <p className="text-sm text-gray-55">{columns.registered.subtitle}</p>
          </div>
          <div className="rounded-xl bg-white p-4">
            <p className="text-lg font-medium text-primary-dark">{columns.premier.title}</p>
            <p className="text-sm text-gray-80">{columns.premier.subtitle}</p>
          </div>
        </div>
        {rows.map((row) => (
          <div key={row.label} className="flex flex-col gap-3 rounded-xl bg-white p-6">
            <p className="text-lg font-medium text-gray-100">{row.label}</p>
            <div className="flex flex-col gap-1 text-base leading-tight text-gray-100">
              <span className="text-sm text-gray-55">{columns.registered.title}</span>
              {renderCell(row.registered)}
            </div>
            <div className="flex flex-col gap-1 rounded-lg bg-neutral-17 p-3 text-base font-medium leading-tight text-gray-100">
              <span className="text-sm font-normal text-primary-dark">{columns.premier.title}</span>
              {renderCell(row.premier)}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden w-full max-w-[1000px] overflow-x-auto lg:block">
        <table className="w-full min-w-[620px] border-separate border-spacing-0 overflow-hidden rounded-16 border border-gray-10 bg-white text-left text-base leading-tight text-gray-100">
          <thead>
            <tr>
              <th scope="col" className="w-2/5 border-b border-gray-10 px-6 py-5 align-bottom text-sm font-medium text-gray-55">{columns.feature}</th>
              <th scope="col" className="w-[30%] border-b border-l border-gray-10 px-6 py-5 align-bottom">
                <p className="text-xl font-medium">{columns.registered.title}</p>
                <p className="text-sm font-normal text-gray-55">{columns.registered.subtitle}</p>
              </th>
              <th scope="col" className="w-[30%] border-b border-l border-gray-10 bg-neutral-17 px-6 py-5 align-bottom">
                <p className="text-xl font-medium text-primary-dark">{columns.premier.title}</p>
                <p className="text-sm font-normal text-gray-80">{columns.premier.subtitle}</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const border = index === rows.length - 1 ? '' : 'border-b border-gray-5';
              return (
                <tr key={row.label}>
                  <th scope="row" className={`px-6 py-4 font-medium ${border}`}>{row.label}</th>
                  <td className={`border-l border-gray-10 px-6 py-4 ${border}`}>{renderCell(row.registered)}</td>
                  <td className={`border-l border-gray-10 bg-neutral-17 px-6 py-4 font-medium ${border}`}>{renderCell(row.premier)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

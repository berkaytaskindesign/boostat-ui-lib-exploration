import type { PromptRow } from "@shared/mock-data";
import { Badge } from "./Badge";
import { Checkbox } from "./Layout";

interface PromptsTableProps {
  rows: PromptRow[];
  selected: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
}

export function PromptsTable({
  rows,
  selected,
  onToggleRow,
  onToggleAll,
}: PromptsTableProps) {
  const allSelected = rows.length > 0 && selected.size === rows.length;
  const someSelected = selected.size > 0 && selected.size < rows.length;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="w-10 px-4 py-3">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={onToggleAll}
                />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Country
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Prompt
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Persona
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Tag
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Created Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selected.has(row.id)}
                    onChange={() => onToggleRow(row.id)}
                  />
                </td>
                <td className="px-4 py-3">
                  <Badge color="blue">{row.country}</Badge>
                </td>
                <td className="max-w-md px-4 py-3 text-gray-900">{row.prompt}</td>
                <td className="px-4 py-3">
                  <Badge color="success">{row.persona}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge color="purple">{row.tag}</Badge>
                </td>
                <td className="px-4 py-3">
                  {row.status === "ACTIVE" ? (
                    <Badge color="success">ACTIVE</Badge>
                  ) : (
                    <Badge color="error">FAILED</Badge>
                  )}
                </td>
                <td className="px-4 py-3 text-gray-600">{row.createdDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

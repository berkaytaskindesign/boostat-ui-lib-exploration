import { useNavigate } from "react-router-dom";
import {
  ACTIVE_PROMPTS,
  PROJECT_NAME,
  PROMPTS,
  TOTAL_PROMPTS,
} from "@shared/mock-data";
import { usePromptTableState } from "@shared/hooks";
import { Icon } from "@shared/icon";
import {
  ArrowDown01Icon,
  BarChartIcon,
  Download01Icon,
  File01Icon,
  SearchIcon,
  SparklesIcon,
} from "@shared/icons";
import { Button } from "../components/Button";
import { StatCard } from "../components/Card";
import { Input } from "../components/Input";
import {
  AppFooter,
  Avatar,
  PageHeader,
  Pagination,
} from "../components/Layout";
import { DemoShell } from "../components/Sidebar";
import { PromptsTable } from "../components/Table";

export default function PromptsPage() {
  const navigate = useNavigate();
  const table = usePromptTableState(PROMPTS);

  return (
    <DemoShell>
      <PageHeader
        breadcrumbs={[
          { label: "Projects" },
          { label: "Shared" },
          { label: "Prompts" },
        ]}
        title="Prompts"
        search={
          <div className="w-64">
            <Input
              placeholder="Search..."
              icon={<Icon icon={SearchIcon} size={18} className="text-gray-400" />}
            />
          </div>
        }
        avatar={<Avatar initials="B" />}
        actions={
          <>
            <Button
              variant="secondary"
              iconLeading={<Icon icon={Download01Icon} size={18} />}
            >
              Export
            </Button>
            <Button
              iconLeading={<Icon icon={BarChartIcon} size={18} />}
              onClick={() => navigate("/analysis")}
            >
              Project Analysis
            </Button>
          </>
        }
      />

      <main className="flex-1 px-8 py-6">
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard
            icon={<Icon icon={BarChartIcon} size={20} className="text-brand-600" />}
            label="Project"
            value={PROJECT_NAME}
          />
          <StatCard
            icon={<Icon icon={File01Icon} size={20} className="text-brand-600" />}
            label="Total Prompts"
            value={TOTAL_PROMPTS}
          />
          <StatCard
            icon={<Icon icon={SparklesIcon} size={20} className="text-brand-600" />}
            label="Active Prompts"
            value={ACTIVE_PROMPTS}
          />
        </div>

        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Prompts Library</h2>
            <p className="text-sm text-gray-600">
              Overview of all prompts created for this project.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button iconTrailing={<Icon icon={ArrowDown01Icon} size={16} />}>
              + New Prompt
            </Button>
            <div className="w-64">
              <Input
                placeholder="Search prompts..."
                value={table.search}
                onChange={(e) => {
                  table.setSearch(e.target.value);
                  table.setPage(1);
                }}
              />
            </div>
          </div>
        </div>

        <div className="mb-3 flex items-center gap-2 rounded-lg bg-gray-50 px-4 py-2 text-sm text-gray-600">
          <span>{table.selected.size} selected</span>
          <span className="text-gray-300">|</span>
          {["Filter", "Edit", "Scan", "Delete"].map((action) => (
            <button
              key={action}
              type="button"
              className="rounded-md px-2 py-1 hover:bg-gray-100"
            >
              {action}
            </button>
          ))}
        </div>

        <PromptsTable
          rows={table.pageItems}
          selected={table.selected}
          onToggleRow={table.toggleRow}
          onToggleAll={table.toggleAll}
        />

        <div className="mt-4 flex justify-end">
          <Pagination
            page={table.page}
            totalPages={table.totalPages}
            onPageChange={table.setPage}
          />
        </div>
      </main>

      <AppFooter />
    </DemoShell>
  );
}

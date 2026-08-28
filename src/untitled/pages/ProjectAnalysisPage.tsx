import { Link } from "react-router-dom";
import {
  ANALYSIS_METRICS,
  CHART_SECTIONS,
  POSITION_TREND,
  PROJECT_NAME,
  SCORE_TIMELINE,
} from "@shared/mock-data";
import {
  DistributionCharts,
  PositionLineChart,
  ScoreLineChart,
} from "@shared/charts";
import { Icon } from "@shared/icon";
import { Analytics01Icon, ArrowUp01Icon, FilterIcon } from "@shared/icons";
import { Button } from "../components/Button";
import { Card, StatCard } from "../components/Card";
import { AppFooter, Avatar, PageHeader } from "../components/Layout";
import { DemoShell } from "../components/Sidebar";

export default function ProjectAnalysisPage() {
  return (
    <DemoShell>
      <PageHeader
        breadcrumbs={[
          { label: "Projects" },
          { label: "Shared" },
          { label: "Prompts", href: "/untitled/" },
          { label: "Project Analysis" },
        ]}
        title="Project Analysis"
        search={
          <div className="w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-400 shadow-xs">
            Search...
          </div>
        }
        avatar={<Avatar initials="B" />}
      />

      <main className="flex-1 px-8 py-6">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Project Analysis</p>
            <h2 className="text-2xl font-semibold text-gray-900">{PROJECT_NAME}</h2>
            <p className="text-sm text-gray-600">
              Comprehensive analysis of all prompts in this project.
            </p>
          </div>
          <Button
            variant="secondary"
            iconLeading={<Icon icon={FilterIcon} size={18} />}
          >
            Filter
          </Button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ANALYSIS_METRICS.map((m) => (
            <StatCard
              key={m.label}
              icon={<Icon icon={Analytics01Icon} size={20} className="text-brand-600" />}
              label={m.label}
              value={m.value}
            />
          ))}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="mb-4 text-base font-semibold text-gray-900">
              Score Timeline
            </h3>
            <ScoreLineChart data={SCORE_TIMELINE} />
          </Card>
          <Card>
            <div className="mb-4 flex items-center gap-6">
              <div>
                <p className="text-sm text-gray-500">Average Position</p>
                <p className="text-3xl font-semibold text-gray-900">3.9</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Trend</p>
                <p className="flex items-center gap-1 text-sm font-medium text-success-600">
                  <Icon icon={ArrowUp01Icon} size={16} />
                  Improving
                </p>
              </div>
            </div>
            <p className="mb-2 text-sm font-medium text-gray-500">
              Position Trend Over Time
            </p>
            <PositionLineChart data={POSITION_TREND} />
          </Card>
        </div>

        <div className="space-y-6">
          {CHART_SECTIONS.map((section) => (
            <Card key={section.title}>
              <DistributionCharts
                title={section.title}
                data={section.data}
                keys={section.keys}
                colors={section.colors}
              />
            </Card>
          ))}
        </div>

        <p className="mt-6 text-sm">
          <Link to="/untitled/" className="text-brand-600 hover:underline">
            ← Back to Prompts
          </Link>
        </p>
      </main>

      <AppFooter />
    </DemoShell>
  );
}

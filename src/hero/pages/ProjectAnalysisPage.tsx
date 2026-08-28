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
import {
  Analytics01Icon,
  ArrowUp01Icon,
  FilterIcon,
  Notification03Icon,
} from "@shared/icons";
import { Avatar, Breadcrumbs, Button, Card } from "@heroui/react";
import { AppFooter, DemoShell } from "../components/Sidebar";

export default function ProjectAnalysisPage() {
  return (
    <DemoShell>
      <header className="border-b border-gray-200 bg-white px-8 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Breadcrumbs>
              <Breadcrumbs.Item href="#">Projects</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#">Shared</Breadcrumbs.Item>
              <Breadcrumbs.Item href="/hero/">Prompts</Breadcrumbs.Item>
              <Breadcrumbs.Item>Project Analysis</Breadcrumbs.Item>
            </Breadcrumbs>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">
              Project Analysis
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-400">
              Search...
            </div>
            <Button variant="ghost" aria-label="Notifications">
              <Icon icon={Notification03Icon} size={16} />
            </Button>
            <Avatar size="sm">
              <Avatar.Fallback className="bg-gray-900 text-white">B</Avatar.Fallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 px-8 py-6">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Project Analysis</p>
            <h2 className="text-2xl font-semibold text-gray-900">{PROJECT_NAME}</h2>
            <p className="text-sm text-gray-600">
              Comprehensive analysis of all prompts in this project.
            </p>
          </div>
          <Button variant="secondary">
            <Icon icon={FilterIcon} size={16} />
            Filter
          </Button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ANALYSIS_METRICS.map((m) => (
            <Card key={m.label} className="p-5">
              <Card.Content className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <Icon icon={Analytics01Icon} size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{m.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{m.value}</p>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <Card.Header>
              <Card.Title>Score Timeline</Card.Title>
            </Card.Header>
            <Card.Content>
              <ScoreLineChart data={SCORE_TIMELINE} />
            </Card.Content>
          </Card>
          <Card className="p-5">
            <Card.Content>
              <div className="mb-4 flex items-center gap-6">
                <div>
                  <p className="text-sm text-gray-500">Average Position</p>
                  <p className="text-3xl font-semibold text-gray-900">3.9</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Trend</p>
                  <p className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <Icon icon={ArrowUp01Icon} size={16} />
                    Improving
                  </p>
                </div>
              </div>
              <p className="mb-2 text-sm font-medium text-gray-500">
                Position Trend Over Time
              </p>
              <PositionLineChart data={POSITION_TREND} />
            </Card.Content>
          </Card>
        </div>

        <div className="space-y-6">
          {CHART_SECTIONS.map((section) => (
            <Card key={section.title} className="p-5">
              <Card.Content>
                <DistributionCharts
                  title={section.title}
                  data={section.data}
                  keys={section.keys}
                  colors={section.colors}
                />
              </Card.Content>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-sm">
          <Link to="/hero/" className="text-blue-600 hover:underline">
            ← Back to Prompts
          </Link>
        </p>
      </main>

      <AppFooter />
    </DemoShell>
  );
}

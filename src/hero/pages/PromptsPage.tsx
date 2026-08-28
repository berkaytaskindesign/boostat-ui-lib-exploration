import type { Selection } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Chip,
  Input,
  Table,
} from "@heroui/react";
import {
  ACTIVE_PROMPTS,
  PROJECT_NAME,
  PROMPTS,
  TOTAL_PROMPTS,
  type PromptRow,
} from "@shared/mock-data";
import { usePromptTableState } from "@shared/hooks";
import { Icon } from "@shared/icon";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  BarChartIcon,
  Download01Icon,
  File01Icon,
  Notification03Icon,
  SparklesIcon,
} from "@shared/icons";
import { AppFooter, DemoShell } from "../components/Sidebar";

function SelectionCheckbox({ label }: { label: string }) {
  return (
    <Checkbox aria-label={label} slot="selection" variant="secondary">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
      </Checkbox.Content>
    </Checkbox>
  );
}

function StatusChip({ status }: { status: PromptRow["status"] }) {
  return (
    <Chip
      color={status === "ACTIVE" ? "success" : "danger"}
      variant="soft"
      size="sm"
    >
      <Chip.Label>{status}</Chip.Label>
    </Chip>
  );
}

export default function PromptsPage() {
  const navigate = useNavigate();
  const table = usePromptTableState(PROMPTS);

  return (
    <DemoShell>
      <header className="border-b border-gray-200 bg-white px-8 py-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <Breadcrumbs>
              <Breadcrumbs.Item href="#">Projects</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#">Shared</Breadcrumbs.Item>
              <Breadcrumbs.Item>Prompts</Breadcrumbs.Item>
            </Breadcrumbs>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">Prompts</h1>
          </div>
          <div className="flex items-center gap-3">
            <Input placeholder="Search..." className="w-64" />
            <Button variant="ghost" aria-label="Notifications">
              <Icon icon={Notification03Icon} size={16} />
            </Button>
            <Avatar size="sm">
              <Avatar.Fallback className="bg-gray-900 text-white">B</Avatar.Fallback>
            </Avatar>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="secondary">
            <Icon icon={Download01Icon} size={16} />
            Export
          </Button>
          <Button onPress={() => navigate("/analysis")}>
            <Icon icon={BarChartIcon} size={16} />
            Project Analysis
          </Button>
        </div>
      </header>

      <main className="flex-1 px-8 py-6">
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: BarChartIcon, label: "Project", value: PROJECT_NAME },
            { icon: File01Icon, label: "Total Prompts", value: TOTAL_PROMPTS },
            { icon: SparklesIcon, label: "Active Prompts", value: ACTIVE_PROMPTS },
          ].map((stat) => (
            <Card key={stat.label} className="p-5">
              <Card.Content className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <Icon icon={stat.icon} size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Prompts Library</h2>
            <p className="text-sm text-gray-600">
              Overview of all prompts created for this project.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button>+ New Prompt</Button>
            <Input
              placeholder="Search prompts..."
              className="w-64"
              value={table.search}
              onChange={(e) => {
                table.setSearch(e.target.value);
                table.setPage(1);
              }}
            />
          </div>
        </div>

        <div className="mb-3 flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-600">
          <span>{table.selected.size} selected</span>
          <span className="text-gray-300">|</span>
          {["Filter", "Edit", "Scan", "Delete"].map((action) => (
            <Button key={action} variant="ghost" size="sm">
              {action}
            </Button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <Table>
            <Table.ScrollContainer>
              <Table.Content
                aria-label="Prompts table"
                className="min-w-[960px] table-fixed"
                selectionMode="multiple"
                selectedKeys={table.selected}
                onSelectionChange={(keys: Selection) => {
                  if (keys === "all") {
                    table.setSelected(new Set(table.pageItems.map((row) => row.id)));
                    return;
                  }
                  table.setSelected(new Set([...keys].map(String)));
                }}
              >
                <Table.Header>
                  <Table.Column id="select" className="w-12 max-w-12 pe-0">
                    <SelectionCheckbox label="Select all" />
                  </Table.Column>
                  <Table.Column id="country" className="w-28">
                    Country
                  </Table.Column>
                  <Table.Column id="prompt" isRowHeader className="w-[42%]">
                    Prompt
                  </Table.Column>
                  <Table.Column id="persona" className="w-36">
                    Persona
                  </Table.Column>
                  <Table.Column id="tag" className="w-36">
                    Tag
                  </Table.Column>
                  <Table.Column id="status" className="w-28">
                    Status
                  </Table.Column>
                  <Table.Column id="createdDate" className="w-32">
                    Created Date
                  </Table.Column>
                </Table.Header>
                <Table.Body items={table.pageItems}>
                  {(row) => (
                    <Table.Row id={row.id}>
                      <Table.Cell className="pe-0">
                        <SelectionCheckbox label={`Select ${row.id}`} />
                      </Table.Cell>
                      <Table.Cell>
                        <Chip color="accent" variant="soft" size="sm">
                          <Chip.Label>{row.country}</Chip.Label>
                        </Chip>
                      </Table.Cell>
                      <Table.Cell className="whitespace-normal">{row.prompt}</Table.Cell>
                      <Table.Cell>
                        <Chip color="success" variant="soft" size="sm">
                          <Chip.Label>{row.persona}</Chip.Label>
                        </Chip>
                      </Table.Cell>
                      <Table.Cell>
                        <Chip variant="soft" size="sm">
                          <Chip.Label>{row.tag}</Chip.Label>
                        </Chip>
                      </Table.Cell>
                      <Table.Cell>
                        <StatusChip status={row.status} />
                      </Table.Cell>
                      <Table.Cell>{row.createdDate}</Table.Cell>
                    </Table.Row>
                  )}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>

        <div className="mt-4 flex justify-end">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Button
              variant="ghost"
              isDisabled={table.page <= 1}
              onPress={() => table.setPage(table.page - 1)}
              aria-label="Previous page"
            >
              <Icon icon={ArrowLeft01Icon} size={16} />
            </Button>
            <span>
              Page {table.page} of {table.totalPages}
            </span>
            <Button
              variant="ghost"
              isDisabled={table.page >= table.totalPages}
              onPress={() => table.setPage(table.page + 1)}
              aria-label="Next page"
            >
              <Icon icon={ArrowRight01Icon} size={16} />
            </Button>
          </div>
        </div>
      </main>

      <AppFooter />
    </DemoShell>
  );
}

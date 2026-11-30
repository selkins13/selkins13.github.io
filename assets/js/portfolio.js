const engagementData = [
  { name: "Aurora Learning Network", work: "Developer platform discovery", stage: "Discovery", owner: "Maya Chen", region: "Americas", age: 48, signal: "Watch" },
  { name: "Harborlight Transit", work: "Delivery workflow design", stage: "Planning", owner: "Jordan Bell", region: "Europe", age: 36, signal: "Watch" },
  { name: "Juniper Health Labs", work: "Engineering enablement", stage: "Delivery", owner: "Priya Rao", region: "Asia Pacific", age: 74, signal: "Risk" },
  { name: "Silverline Energy", work: "Automation foundations", stage: "Delivery", owner: "Maya Chen", region: "Americas", age: 29, signal: "Healthy" },
  { name: "Atlas Community Bank", work: "Platform operating model", stage: "Planning", owner: "Luis Moreno", region: "Americas", age: 58, signal: "Risk" },
  { name: "Ember Arts Foundation", work: "Collaboration assessment", stage: "Discovery", owner: "Jordan Bell", region: "Europe", age: 18, signal: "Healthy" },
  { name: "Bluebird Foods", work: "Developer experience roadmap", stage: "Delivery", owner: "Priya Rao", region: "Asia Pacific", age: 41, signal: "Watch" },
  { name: "Cedar Peak Robotics", work: "Workflow modernization", stage: "Complete", owner: "Luis Moreno", region: "Americas", age: 83, signal: "Healthy" },
  { name: "Mosaic Civic Works", work: "Team enablement series", stage: "Complete", owner: "Jordan Bell", region: "Europe", age: 67, signal: "Healthy" },
  { name: "Tidal Research Group", work: "Automation readiness", stage: "Intake", owner: "Priya Rao", region: "Asia Pacific", age: 12, signal: "Healthy" },
  { name: "Pioneer Housing Co-op", work: "Platform strategy", stage: "Intake", owner: "Maya Chen", region: "Americas", age: 9, signal: "Healthy" },
  { name: "Willowfield Media", work: "Delivery measurement", stage: "Complete", owner: "Luis Moreno", region: "Europe", age: 62, signal: "Healthy" }
];

const trendData = [
  { month: "Jun", started: 7, completed: 4 },
  { month: "Jul", started: 9, completed: 6 },
  { month: "Aug", started: 8, completed: 7 },
  { month: "Sep", started: 11, completed: 8 },
  { month: "Oct", started: 10, completed: 10 },
  { month: "Nov", started: 13, completed: 11 }
];

const projectionWeeks = ["Dec 7", "Dec 14", "Dec 21", "Dec 28", "Jan 4", "Jan 11"];
const actualWeeks = ["Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30"];
const actualMonths = ["Aug", "Sep", "Oct", "Nov"];

const people = [
  {
    name: "Avery Brooks", initials: "AB", role: "Delivery Lead", region: "Americas", group: "Platform Programs", color: "#4555a9",
    projectedHours: [30, 34, 36, 32, 28, 24],
    actuals: [[32, 30], [34, 35], [36, 34], [34, 32], [32, 31], [30, 28]],
    monthlyActual: [74, 81, 84, 78],
    assignments: [["Orchid Launch", "Delivery coordination", "14–18h/week"], ["Beacon Research", "Decision facilitation", "10–12h/week"]],
    projectionNote: "Estimated room opens after the year-end launch checkpoint.",
    actualNote: "Recent delivery stayed close to plan, with a small downward variance as discovery work completed."
  },
  {
    name: "Noah Kim", initials: "NK", role: "Technical Advisor", region: "Europe", group: "Platform Programs", color: "#17636b",
    projectedHours: [38, 42, 40, 34, 32, 30],
    actuals: [[36, 39], [38, 41], [40, 42], [38, 37], [36, 35], [34, 33]],
    monthlyActual: [88, 96, 101, 87],
    assignments: [["Atlas Portal", "Architecture guidance", "20–24h/week"], ["Workflow automation", "Technical review", "10–14h/week"]],
    projectionNote: "The second week exceeds assumed capacity; sequence the architecture reviews before confirming new work.",
    actualNote: "Two completed weeks ran above plan, followed by a return to a sustainable range."
  },
  {
    name: "Sofia Martin", initials: "SM", role: "Experience Strategist", region: "Americas", group: "Experience Enablement", color: "#7b405e",
    projectedHours: [24, 28, 30, 26, 30, 32],
    actuals: [[28, 26], [30, 29], [30, 31], [28, 27], [28, 26], [30, 29]],
    monthlyActual: [69, 73, 71, 70],
    assignments: [["Orchid Launch", "Journey design", "12–16h/week"], ["Nova Journey", "Research synthesis", "10–12h/week"]],
    projectionNote: "Has space for a short discovery engagement throughout the horizon.",
    actualNote: "Actual time remained stable and slightly below plan across the recent period."
  },
  {
    name: "Eli Turner", initials: "ET", role: "Technical Advisor", region: "Asia Pacific", group: "Developer Systems", color: "#6b501e",
    projectedHours: [34, 38, 44, 42, 36, 34],
    actuals: [[34, 35], [36, 38], [38, 41], [40, 43], [38, 40], [36, 35]],
    monthlyActual: [82, 91, 103, 96],
    assignments: [["Beacon Research", "Systems analysis", "16–20h/week"], ["Atlas Portal", "Implementation review", "14–18h/week"]],
    projectionNote: "Weeks three and four need a staffing decision before the work is committed.",
    actualNote: "Actual demand exceeded plan for four consecutive weeks, signaling a sequencing issue rather than an individual performance concern."
  },
  {
    name: "Zara Okafor", initials: "ZO", role: "Program Partner", region: "Europe", group: "Experience Enablement", color: "#514393",
    projectedHours: [22, 26, 28, 30, 32, 34],
    actuals: [[24, 22], [26, 25], [28, 27], [28, 29], [30, 28], [30, 31]],
    monthlyActual: [62, 66, 70, 73],
    assignments: [["Nova Journey", "Program operations", "12–16h/week"], ["Team enablement", "Workshop planning", "8–12h/week"]],
    projectionNote: "A good fit for a staged coordination request beginning in early January.",
    actualNote: "Plan and actuals remained closely aligned while enablement work ramped gradually."
  },
  {
    name: "Mateo Silva", initials: "MS", role: "Data Strategist", region: "Americas", group: "Developer Systems", color: "#286246",
    projectedHours: [35, 37, 34, 30, 28, 26],
    actuals: [[34, 36], [36, 37], [38, 36], [36, 35], [34, 33], [32, 31]],
    monthlyActual: [86, 91, 89, 84],
    assignments: [["Beacon Research", "Measurement design", "18–22h/week"], ["Insights model", "Data validation", "10–14h/week"]],
    projectionNote: "Capacity opens as the measurement model moves from design into maintenance.",
    actualNote: "Recent actuals trended down with the planned transition from build work to validation."
  }
];

const resourceRequests = [
  { title: "Northstar discovery lead", opportunity: "Fictional developer platform assessment", role: "Delivery Lead", region: "Americas", priority: "High", hours: 18, start: "Jan 4", held: "Avery Brooks held through Dec 18" },
  { title: "Technical workflow advisor", opportunity: "Synthetic automation readiness program", role: "Technical Advisor", region: "Europe", priority: "High", hours: 24, start: "Dec 14", held: "No resource held" },
  { title: "Enablement program partner", opportunity: "Fictional learning journey rollout", role: "Program Partner", region: "Europe", priority: "Medium", hours: 16, start: "Jan 11", held: "Zara Okafor tentatively held" },
  { title: "Measurement strategy support", opportunity: "Synthetic product insights initiative", role: "Data Strategist", region: "Americas", priority: "Medium", hours: 12, start: "Jan 4", held: "No resource held" }
];

const journey = [
  { week: "Before day one", title: "Get oriented", text: "Meet your support network and understand how the team communicates." },
  { week: "Week one", title: "See the system", text: "Trace a project from intake through learning and closeout." },
  { week: "Weeks two–three", title: "Practice with support", text: "Co-lead a real workflow using templates and peer review." },
  { week: "Week four", title: "Own and improve", text: "Run a workflow, capture feedback, and suggest one improvement." }
];

const guides = [
  { title: "Shape a new request", phase: "Intake", roles: ["Delivery Lead", "Program Partner"], time: "15 min", description: "Turn an incoming need into a clear problem statement and next decision.", steps: ["Name the audience and desired change.", "Capture constraints and known dependencies.", "Write the next decision and its owner."] },
  { title: "Plan a healthy kickoff", phase: "Plan", roles: ["Delivery Lead", "Technical Guide"], time: "20 min", description: "Align outcomes, roles, working agreements, and early risks.", steps: ["Confirm the outcome and non-goals.", "Map decision owners and communication rhythm.", "Record risks and the first learning checkpoint."] },
  { title: "Run a weekly pulse", phase: "Deliver", roles: ["Delivery Lead", "Program Partner", "Technical Guide"], time: "10 min", description: "Use signals and exceptions to keep work moving without status theater.", steps: ["Review movement since the last pulse.", "Discuss only blocked or changed items.", "Confirm owners and dates for next actions."] },
  { title: "Capture reusable learning", phase: "Learn", roles: ["Program Partner", "Technical Guide"], time: "25 min", description: "Turn project observations into guidance another team can use.", steps: ["Separate evidence from interpretation.", "Describe the context where the learning applies.", "Publish the smallest reusable artifact."] },
  { title: "Close with intention", phase: "Close", roles: ["Delivery Lead", "Program Partner"], time: "15 min", description: "Confirm completion, ownership, follow-up, and lessons before moving on.", steps: ["Validate completion signals.", "Transfer open ownership explicitly.", "Schedule the learning review if needed."] },
  { title: "Ask for an expert review", phase: "Collaborate", roles: ["Technical Guide"], time: "8 min", description: "Give reviewers enough context to provide fast, useful feedback.", steps: ["State the decision or risk.", "Link only the essential context.", "Set the response window and fallback."] }
];

const principles = [
  { icon: "◇", title: "Make the decision visible", text: "A good process clarifies what choice is being made, by whom, and with which evidence." },
  { icon: "⌁", title: "Prefer useful defaults", text: "Templates should remove setup work while leaving room for judgment and context." },
  { icon: "◎", title: "Close the learning loop", text: "Every workflow should create a signal that improves the next version of the system." },
  { icon: "↗", title: "Escalate with options", text: "Raise risk early and pair it with the clearest available paths forward." },
  { icon: "✦", title: "Document for the next person", text: "Write enough context that someone outside the original conversation can act." },
  { icon: "◫", title: "Protect sustainable pace", text: "Capacity, focus, and recovery are design constraints—not afterthoughts." }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);

const demoConfigs = {
  engagement: {
    id: "engagement-demo",
    title: "Engagement lifecycle intelligence",
    lede: "Explore how filters, portfolio signals, lifecycle stages, and aging views work together to turn reporting into a clear next action.",
    tasks: ["Filter by region or owner.", "Compare starts and completions.", "Expand the attention list to inspect risk signals."]
  },
  capacity: {
    id: "capacity-demo",
    title: "Resource capacity & utilization",
    lede: "Explore forward staffing estimates alongside completed-week actuals, open resource requests, and the context behind each person’s assignments.",
    tasks: ["Switch between the forward plan and recent actuals.", "Filter by delivery role or region.", "Select a person and compare assignments, plan, and actual signals."]
  },
  playbook: {
    id: "playbook-demo",
    title: "Interactive onboarding playbook",
    lede: "Explore a role-aware learning journey that combines first-month guidance with a searchable, reusable process library.",
    tasks: ["Change the selected role.", "Search for a process or phase.", "Open a guide and review its reusable steps."]
  }
};

function initFocusedDemo() {
  const key = new URLSearchParams(window.location.search).get("demo");
  const config = demoConfigs[key];
  if (!config) return;
  const article = document.getElementById(config.id);
  if (!article) return;

  document.body.classList.add("demo-explore");
  article.classList.add("active-demo");
  document.title = `${config.title} | Sarah Elkins`;
  const intro = document.createElement("section");
  intro.className = "demo-explore-intro";
  intro.setAttribute("aria-labelledby", "demo-explore-title");
  intro.innerHTML = `<div class="shell"><a class="demo-back-link" href="${window.location.pathname}#work"><span aria-hidden="true">←</span> Back to all case studies</a><div class="demo-explore-grid"><div><p class="eyebrow">Interactive portfolio demo</p><h1 id="demo-explore-title">${escapeHtml(config.title)}</h1><p class="explore-lede">${escapeHtml(config.lede)}</p></div><aside class="demo-try-panel" aria-label="Suggested demo tasks"><strong>Try these controls</strong><ul>${config.tasks.map((task) => `<li>${escapeHtml(task)}</li>`).join("")}</ul></aside></div></div>`;
  article.before(intro);

  $$(".primary-nav a[href^='#'], .footer-links a[href^='#']").forEach((link) => {
    link.href = `${window.location.pathname}${link.getAttribute("href")}`;
  });
}

function initNavigation() {
  const toggle = $(".nav-toggle");
  const nav = $("#primary-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#primary-nav a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function filteredEngagements() {
  const region = $("#engagement-region").value;
  const owner = $("#engagement-owner").value;
  return engagementData.filter((item) => (region === "all" || item.region === region) && (owner === "all" || item.owner === owner));
}

let showAllAttention = false;

function renderEngagementDashboard() {
  const data = filteredEngagements();
  const active = data.filter((item) => item.stage !== "Complete");
  const completed = data.filter((item) => item.stage === "Complete");
  const attention = data.filter((item) => item.signal !== "Healthy").sort((a, b) => b.age - a.age);
  const averageAge = active.length ? Math.round(active.reduce((sum, item) => sum + item.age, 0) / active.length) : 0;
  const kpis = [
    ["Active engagements", active.length, `${data.length} in selected portfolio`],
    ["Completed", completed.length, "Ready for learning review"],
    ["Needs attention", attention.length, attention.length ? "Prioritize this week" : "No exceptions found"],
    ["Average active age", `${averageAge}d`, "Across current work"]
  ];
  $("#engagement-kpis").innerHTML = kpis.map(([label, value, note]) => `<div class="kpi-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`).join("");

  const maxTrend = Math.max(...trendData.flatMap((item) => [item.started, item.completed]));
  $("#trend-chart").setAttribute("aria-label", `All regions and owners monthly engagement momentum: ${trendData.map((item) => `${item.month}, ${item.started} started and ${item.completed} completed`).join("; ")}`);
  $("#trend-chart").innerHTML = trendData.map((item) => `<div class="month-bars" title="${item.month}: ${item.started} started, ${item.completed} completed"><i style="height:${(item.started / maxTrend) * 92}%"></i><i style="height:${(item.completed / maxTrend) * 92}%"></i><span>${item.month}</span></div>`).join("");

  const stages = ["Intake", "Discovery", "Planning", "Delivery", "Complete"];
  const counts = stages.map((stage) => [stage, data.filter((item) => item.stage === stage).length]);
  const maxStage = Math.max(1, ...counts.map(([, count]) => count));
  $("#pipeline-chart").setAttribute("aria-label", `Lifecycle mix: ${counts.map(([stage, count]) => `${stage}, ${count}`).join("; ")}`);
  $("#pipeline-chart").innerHTML = counts.map(([stage, count]) => `<div class="pipeline-row"><span>${stage}</span><div class="pipeline-track"><div class="pipeline-fill" style="width:${(count / maxStage) * 100}%"></div></div><strong>${count}</strong></div>`).join("");

  const visible = showAllAttention ? attention : attention.slice(0, 3);
  $("#attention-table").innerHTML = visible.length ? visible.map((item) => `<tr><td><span class="table-title">${escapeHtml(item.name)}</span><span class="table-subtitle">${escapeHtml(item.work)}</span></td><td><span class="stage-pill">${item.stage}</span></td><td>${escapeHtml(item.owner)}</td><td>${item.age} days</td><td><span class="signal-pill signal-pill--${item.signal.toLowerCase()}">${item.signal}</span></td></tr>`).join("") : `<tr><td colspan="5"><div class="empty-state">No attention signals match these filters.</div></td></tr>`;
  const button = $("#attention-toggle");
  button.hidden = attention.length <= 3;
  button.textContent = showAllAttention ? "Show fewer" : `Show all (${attention.length})`;
}

function initEngagementDashboard() {
  const ownerSelect = $("#engagement-owner");
  [...new Set(engagementData.map((item) => item.owner))].sort().forEach((owner) => ownerSelect.insertAdjacentHTML("beforeend", `<option value="${owner}">${owner}</option>`));
  ["#engagement-region", "#engagement-owner"].forEach((selector) => $(selector).addEventListener("change", renderEngagementDashboard));
  $("#attention-toggle").addEventListener("click", () => { showAllAttention = !showAllAttention; renderEngagementDashboard(); });
  renderEngagementDashboard();
}

const utilizationState = (hours) => hours > 40 ? "over" : hours >= 36 ? "high" : hours >= 28 ? "balanced" : "available";
let selectedPerson = people[0].name;
let capacityMode = new URLSearchParams(window.location.search).get("capacityView") === "actuals" ? "actuals" : "projection";

function filteredPeople() {
  const role = $("#capacity-role").value;
  const region = $("#capacity-region").value;
  return people.filter((person) => (role === "all" || person.role === role) && (region === "all" || person.region === region));
}

function renderCapacitySummary(filtered) {
  if (capacityMode === "projection") {
    const values = filtered.flatMap((person) => person.projectedHours);
    const average = values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;
    const openWeeks = values.filter((value) => value < 28).length;
    const constrained = values.filter((value) => value > 40).length;
    $("#capacity-summary").innerHTML = [
      ["Average projected", `${average}h`, "#2d8d85"],
      ["Open-capacity weeks", openWeeks, "#7ca9a5"],
      ["Constrained weeks", constrained, constrained ? "#c85a66" : "#7ca9a5"]
    ].map(([label, value, color]) => `<div class="summary-card"><div><span>${label}</span><strong>${value}</strong></div><i style="background:${color}"></i></div>`).join("");
    return;
  }

  const actuals = filtered.flatMap((person) => person.actuals);
  const planned = actuals.reduce((sum, [plan]) => sum + plan, 0);
  const actual = actuals.reduce((sum, [, completed]) => sum + completed, 0);
  const count = actuals.length || 1;
  const variance = Math.round(((actual - planned) / count) * 10) / 10;
  $("#capacity-summary").innerHTML = [
    ["Average planned", `${Math.round(planned / count)}h`, "#7ca9a5"],
    ["Average actual", `${Math.round(actual / count)}h`, "#2d8d85"],
    ["Average variance", `${variance > 0 ? "+" : ""}${variance}h`, Math.abs(variance) > 2 ? "#c85a66" : "#7ca9a5"]
  ].map(([label, value, color]) => `<div class="summary-card"><div><span>${label}</span><strong>${value}</strong></div><i style="background:${color}"></i></div>`).join("");
}

function renderCapacityTrend(filtered) {
  const panel = $("#capacity-trend-panel");
  panel.hidden = capacityMode !== "actuals";
  if (panel.hidden) return;
  const values = actualMonths.map((month, index) => {
    const monthly = filtered.map((person) => person.monthlyActual[index]);
    return [month, monthly.length ? Math.round(monthly.reduce((sum, value) => sum + value, 0) / monthly.length) : 0];
  });
  const maximum = Math.max(100, ...values.map(([, value]) => value));
  const chart = $("#capacity-trend-chart");
  chart.setAttribute("aria-label", `Monthly actual utilization for the selected population: ${values.map(([month, value]) => `${month}, ${value}%`).join("; ")}`);
  chart.innerHTML = values.map(([month, value]) => `<div class="capacity-trend-month"><div class="capacity-trend-track"><i class="week-block--${utilizationState((value / 100) * 40)}" style="height:${Math.max(8, (value / maximum) * 100)}%"></i></div><strong>${value}%</strong><span>${month}</span></div>`).join("");
}

function renderResourceRequests() {
  const role = $("#capacity-role").value;
  const region = $("#capacity-region").value;
  const requests = resourceRequests.filter((request) => (role === "all" || request.role === role) && (region === "all" || request.region === region));
  $("#resource-requests").innerHTML = requests.length ? requests.map((request) => `<article class="request-card"><div class="request-card-top"><span class="priority-pill priority-pill--${request.priority.toLowerCase()}">${request.priority} priority</span><span>${request.start}</span></div><h5>${escapeHtml(request.title)}</h5><p>${escapeHtml(request.opportunity)}</p><dl><div><dt>Role</dt><dd>${escapeHtml(request.role)}</dd></div><div><dt>Requested</dt><dd>${request.hours}h/week</dd></div><div><dt>Region</dt><dd>${escapeHtml(request.region)}</dd></div></dl><small>${escapeHtml(request.held)}</small></article>`).join("") : `<div class="empty-state">No open requests match these filters.</div>`;
}

function renderCapacityPlanner() {
  const filtered = filteredPeople();
  if (!filtered.some((person) => person.name === selectedPerson)) selectedPerson = filtered[0]?.name;
  const labels = capacityMode === "projection" ? projectionWeeks : actualWeeks;
  renderCapacitySummary(filtered);
  renderCapacityTrend(filtered);
  renderResourceRequests();
  $("#capacity-method-note").innerHTML = capacityMode === "projection"
    ? `<strong>Forward estimate:</strong> weekly hours are derived from fictional assignment allocations and a 40-hour planning assumption. They are directional—not exact source-system forecasts.`
    : `<strong>Completed-week learning:</strong> planned and actual hours are synthetic snapshots used to inspect variance and improve future staffing decisions.`;
  $("#resource-list").setAttribute("aria-label", capacityMode === "projection" ? "Six-week projected staffing by person" : "Six completed weeks of actual versus planned hours by person");
  $("#resource-list").innerHTML = filtered.length ? filtered.map((person) => {
    const blocks = capacityMode === "projection"
      ? person.projectedHours.map((hours, index) => `<span class="week-block week-block--${utilizationState(hours)}" aria-label="${labels[index]}: ${hours} projected hours, ${Math.round((hours / 40) * 100)}% utilization"><span class="week-date" aria-hidden="true">${labels[index]}</span><span class="week-value">${hours}h</span><span class="week-subvalue">${Math.round((hours / 40) * 100)}%</span></span>`).join("")
      : person.actuals.map(([planned, actual], index) => `<span class="week-block week-block--${utilizationState(actual)}" aria-label="${labels[index]}: ${actual} actual hours versus ${planned} planned hours"><span class="week-date" aria-hidden="true">${labels[index]}</span><span class="week-value">${actual}h</span><span class="week-subvalue">plan ${planned}h</span></span>`).join("");
    return `<button class="resource-row ${person.name === selectedPerson ? "active" : ""}" type="button" data-person="${escapeHtml(person.name)}" aria-pressed="${person.name === selectedPerson}"><span class="person"><span class="avatar" style="background:${person.color}">${person.initials}</span><span><strong>${escapeHtml(person.name)}</strong><span>${escapeHtml(person.role)} · ${escapeHtml(person.region)}</span></span></span><span class="week-blocks">${blocks}</span></button>`;
  }).join("") : `<div class="empty-state">No people match this role and region.</div>`;
  $$(".resource-row").forEach((button) => button.addEventListener("click", () => {
    selectedPerson = button.dataset.person;
    $$(".resource-row").forEach((row) => {
      const active = row.dataset.person === selectedPerson;
      row.classList.toggle("active", active);
      row.setAttribute("aria-pressed", String(active));
    });
    renderPersonDetail(filtered.find((person) => person.name === selectedPerson));
  }));
  renderPersonDetail(filtered.find((person) => person.name === selectedPerson));
}

function renderPersonDetail(person) {
  const root = $("#resource-detail");
  if (!person) {
    root.innerHTML = `<div class="empty-state">Choose a team member to see details.</div>`;
    return;
  }
  if (capacityMode === "projection") {
    const average = Math.round(person.projectedHours.reduce((sum, value) => sum + value, 0) / person.projectedHours.length);
    root.innerHTML = `<span class="avatar detail-avatar" style="background:${person.color}">${person.initials}</span><h4>${escapeHtml(person.name)}</h4><p>${escapeHtml(person.role)} · ${escapeHtml(person.group)}</p><div class="detail-stat"><span>Average projected hours</span><strong>${average}h</strong></div><p class="demo-kicker">Projected assignments</p><ul class="assignment-list">${person.assignments.map(([name, contribution, hours]) => `<li><strong>${escapeHtml(name)}</strong><span>${escapeHtml(contribution)} · ${hours}</span></li>`).join("")}</ul><div class="detail-note">${escapeHtml(person.projectionNote)}</div>`;
    return;
  }
  const planned = person.actuals.reduce((sum, [value]) => sum + value, 0);
  const actual = person.actuals.reduce((sum, [, value]) => sum + value, 0);
  const variance = actual - planned;
  root.innerHTML = `<span class="avatar detail-avatar" style="background:${person.color}">${person.initials}</span><h4>${escapeHtml(person.name)}</h4><p>${escapeHtml(person.role)} · six completed weeks</p><div class="detail-stat"><span>Total actual vs plan</span><strong>${actual}h / ${planned}h</strong></div><p class="demo-kicker">Weekly comparison</p><ul class="actual-comparison-list">${person.actuals.map(([plan, completed], index) => `<li><span>${actualWeeks[index]}</span><strong class="${completed > plan ? "variance-over" : ""}">${completed - plan > 0 ? "+" : ""}${completed - plan}h</strong><small>${completed} actual / ${plan} planned</small></li>`).join("")}</ul><div class="detail-note">${variance > 0 ? `Net variance +${variance}h. ` : `Net variance ${variance}h. `}${escapeHtml(person.actualNote)}</div>`;
}

function activateCapacityMode(mode, updateHistory = true) {
  capacityMode = mode;
  $$(".capacity-tab").forEach((tab) => {
    const active = tab.dataset.capacityMode === capacityMode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.setAttribute("tabindex", active ? "0" : "-1");
    if (active) $("#capacity-view-panel").setAttribute("aria-labelledby", tab.id);
  });
  if (updateHistory) {
    const url = new URL(window.location.href);
    if (capacityMode === "actuals") url.searchParams.set("capacityView", "actuals");
    else url.searchParams.delete("capacityView");
    window.history.pushState({ capacityMode }, "", url);
  }
  renderCapacityPlanner();
}

function initCapacityPlanner() {
  const roleSelect = $("#capacity-role");
  const regionSelect = $("#capacity-region");
  [...new Set(people.map((person) => person.role))].sort().forEach((role) => roleSelect.insertAdjacentHTML("beforeend", `<option value="${role}">${role}</option>`));
  [...new Set(people.map((person) => person.region))].sort().forEach((region) => regionSelect.insertAdjacentHTML("beforeend", `<option value="${region}">${region}</option>`));
  ["#capacity-role", "#capacity-region"].forEach((selector) => $(selector).addEventListener("change", renderCapacityPlanner));
  $$(".capacity-tab").forEach((button) => button.addEventListener("click", () => activateCapacityMode(button.dataset.capacityMode)));
  $(".capacity-tabs").addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const tabs = $$(".capacity-tab");
    const current = tabs.indexOf(document.activeElement);
    const next = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
        : (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    tabs[next].click();
  });
  window.addEventListener("popstate", () => {
    const mode = new URLSearchParams(window.location.search).get("capacityView") === "actuals" ? "actuals" : "projection";
    activateCapacityMode(mode, false);
  });
  activateCapacityMode(capacityMode, false);
}

let activePlaybookView = "journey";

function visibleGuides() {
  const role = $("#playbook-role").value;
  const query = $("#playbook-search").value.trim().toLowerCase();
  return guides.filter((guide) => guide.roles.includes(role) && (!query || [guide.title, guide.phase, guide.description, ...guide.steps].join(" ").toLowerCase().includes(query)));
}

function guideMarkup(guide) {
  return `<article class="guide-card"><div class="guide-card-top"><strong>${escapeHtml(guide.title)}</strong></div><p>${escapeHtml(guide.description)}</p><div class="guide-meta"><span>${guide.phase}</span><span>${guide.time}</span></div><details><summary>View steps</summary><ol>${guide.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol></details></article>`;
}

function renderPlaybook() {
  const root = $("#playbook-content");
  const role = $("#playbook-role").value;
  const results = visibleGuides();
  $$(".sidebar-link").forEach((button) => {
    const active = button.dataset.playbookView === activePlaybookView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (activePlaybookView === "journey") {
    root.innerHTML = `<section class="playbook-welcome"><p class="demo-kicker">Welcome, ${escapeHtml(role)}</p><h3>Your first month at Canopy</h3><p>Follow the journey in sequence, or use the process library whenever you need an answer in the flow of work.</p></section><div class="journey-grid">${journey.map((item) => `<article class="journey-card"><span>${item.week}</span><strong>${item.title}</strong><p>${item.text}</p></article>`).join("")}</div><div class="guide-heading"><h4>Recommended for your role</h4><span>${results.length} guides</span></div><div class="guide-list">${results.length ? results.slice(0, 4).map(guideMarkup).join("") : `<div class="empty-state">No guides match your search.</div>`}</div>`;
  } else if (activePlaybookView === "library") {
    root.innerHTML = `<div class="guide-heading"><div><p class="demo-kicker">Reusable guidance</p><h3>Process library</h3></div><span>${results.length} guides for ${escapeHtml(role)}</span></div><div class="guide-list">${results.length ? results.map(guideMarkup).join("") : `<div class="empty-state">No guides match your search and role.</div>`}</div>`;
  } else {
    const query = $("#playbook-search").value.trim().toLowerCase();
    const filteredPrinciples = principles.filter((principle) => !query || `${principle.title} ${principle.text}`.toLowerCase().includes(query));
    root.innerHTML = `<div class="guide-heading"><div><p class="demo-kicker">Shared expectations</p><h3>Working principles</h3></div><span>${filteredPrinciples.length} principles</span></div><div class="principles-grid">${filteredPrinciples.length ? filteredPrinciples.map((principle) => `<article class="principle-card"><span aria-hidden="true">${principle.icon}</span><strong>${principle.title}</strong><p>${principle.text}</p></article>`).join("") : `<div class="empty-state">No principles match your search.</div>`}</div>`;
  }
}

function initPlaybook() {
  $$(".sidebar-link").forEach((button) => button.addEventListener("click", () => { activePlaybookView = button.dataset.playbookView; renderPlaybook(); }));
  $("#playbook-role").addEventListener("change", renderPlaybook);
  $("#playbook-search").addEventListener("input", renderPlaybook);
  renderPlaybook();
}

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  initFocusedDemo();
  initNavigation();
  initEngagementDashboard();
  initCapacityPlanner();
  initPlaybook();
});

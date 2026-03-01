// script.js
const JOBS = [
  {
    id: "mfc",
    companyName: "Mobile First Corp",
    position: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
    status: "not_applied",
  },
  {
    id: "wfa",
    companyName: "WebFlow Agency",
    position: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.",
    status: "not_applied",
  },
  {
    id: "dvs",
    companyName: "DataViz Solutions",
    position: "Data Visualization Specialist",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$125,000 - $165,000",
    description: "Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.",
    status: "not_applied",
  },
  {
    id: "cfi",
    companyName: "CloudFirst Inc",
    position: "Backend Developer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$140,000 - $190,000",
    description: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.",
    status: "not_applied",
  },
  {
    id: "il",
    companyName: "Innovation Labs",
    position: "UI/UX Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.",
    status: "not_applied",
  },
  {
    id: "mcs",
    companyName: "MegaCorp Solutions",
    position: "JavaScript Developer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$130,000 - $170,000",
    description: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.",
    status: "not_applied",
  },
  {
    id: "sxyz",
    companyName: "StartupXYZ",
    position: "Full Stack Engineer",
    location: "Remote",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.",
    status: "not_applied",
  },
  {
    id: "tci",
    companyName: "TechCorp Industries",
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.",
    status: "not_applied",
  },
];

let jobs = JOBS.map((j) => ({ ...j }));
let activeTab = "all";

const elTotal = document.getElementById("totalCount");
const elInterview = document.getElementById("interviewCount");
const elRejected = document.getElementById("rejectedCount");
const elTabCount = document.getElementById("tabCount");
const elList = document.getElementById("jobsList");
const elEmpty = document.getElementById("emptyState");
const elEmptySubtitle = document.getElementById("emptySubtitle");

const tabAllBtn = document.getElementById("tabAll");
const tabInterviewBtn = document.getElementById("tabInterview");
const tabRejectedBtn = document.getElementById("tabRejected");

const statusPill = (status) => {
  if (status === "interview") return { text: "INTERVIEW", cls: "bg-emerald-50 text-emerald-700" };
  if (status === "rejected") return { text: "REJECTED", cls: "bg-rose-50 text-rose-700" };
  return { text: "NOT APPLIED", cls: "bg-blue-50 text-blue-700" };
};

const setTabBtnClass = (btn, isActive) => {
  btn.className = isActive
    ? "flex-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white sm:flex-none"
    : "flex-1 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 sm:flex-none";
};

const setTab = (tab) => {
  activeTab = tab;
  setTabBtnClass(tabAllBtn, tab === "all");
  setTabBtnClass(tabInterviewBtn, tab === "interview");
  setTabBtnClass(tabRejectedBtn, tab === "rejected");
  render();
};

const filteredJobs = () => {
  if (activeTab === "interview") return jobs.filter((j) => j.status === "interview");
  if (activeTab === "rejected") return jobs.filter((j) => j.status === "rejected");
  return jobs;
};

const updateCounts = () => {
  const total = jobs.length;
  const interview = jobs.filter((j) => j.status === "interview").length;
  const rejected = jobs.filter((j) => j.status === "rejected").length;

  elTotal.textContent = total;
  elInterview.textContent = interview;
  elRejected.textContent = rejected;

  const visible = filteredJobs().length;
  elTabCount.textContent = `${visible} jobs`;
};

const cardHTML = (job) => {
  const pill = statusPill(job.status);

  const interviewActive = job.status === "interview";
  const rejectedActive = job.status === "rejected";

  const interviewBtnClass = interviewActive
    ? "rounded-md border border-emerald-500 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"
    : "rounded-md border border-emerald-500 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-600 hover:bg-emerald-50";

  const rejectedBtnClass = rejectedActive
    ? "rounded-md border border-rose-500 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700"
    : "rounded-md border border-rose-500 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50";

  return `
    <div class="px-6 py-6">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <p class="text-sm font-semibold text-slate-900">${job.companyName}</p>
          <p class="mt-0.5 text-xs text-slate-500">${job.position}</p>

          <p class="mt-3 text-xs text-slate-400">
            ${job.location} • ${job.type} • ${job.salary}
          </p>

          <span class="mt-3 inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold ${pill.cls}">
            ${pill.text}
          </span>

          <p class="mt-3 max-w-2xl text-xs leading-5 text-slate-600">${job.description}</p>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <button class="${interviewBtnClass}" data-action="toggle-status" data-id="${job.id}" data-status="interview">INTERVIEW</button>
            <button class="${rejectedBtnClass}" data-action="toggle-status" data-id="${job.id}" data-status="rejected">REJECTED</button>
          </div>
        </div>

        <button class="mt-1 inline-flex h-8 w-8 flex-none items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-600" data-action="delete" data-id="${job.id}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4">
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M6 6l1 16h10l1-16" />
            <path d="M10 11v7" />
            <path d="M14 11v7" />
          </svg>
        </button>
      </div>
    </div>
  `;
};

const renderEmptyState = (show) => {
  if (show) {
    elList.classList.add("hidden");
    elEmpty.classList.remove("hidden");
    if (activeTab === "interview") elEmptySubtitle.textContent = "You don't have any interview jobs yet. Mark a job as Interview from All tab.";
    else if (activeTab === "rejected") elEmptySubtitle.textContent = "You don't have any rejected jobs yet. Mark a job as Rejected from All tab.";
    else elEmptySubtitle.textContent = "No jobs available right now.";
  } else {
    elEmpty.classList.add("hidden");
    elList.classList.remove("hidden");
  }
};

const render = () => {
  updateCounts();
  const list = filteredJobs();
  if (activeTab !== "all" && list.length === 0) {
    renderEmptyState(true);
    return;
  }
  renderEmptyState(false);
  elList.innerHTML = list.map(cardHTML).join("");
};

const toggleStatus = (id, status) => {
  const job = jobs.find((j) => j.id === id);
  if (!job) return;
  const nextStatus = job.status === status ? "not_applied" : status;
  jobs = jobs.map((j) => (j.id === id ? { ...j, status: nextStatus } : j));
  render();
};

const deleteJob = (id) => {
  jobs = jobs.filter((j) => j.id !== id);
  render();
};

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("#tabAll, #tabInterview, #tabRejected");
  if (tabBtn) {
    if (tabBtn.id === "tabAll") setTab("all");
    if (tabBtn.id === "tabInterview") setTab("interview");
    if (tabBtn.id === "tabRejected") setTab("rejected");
    return;
  }

  const actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;

  const action = actionBtn.getAttribute("data-action");
  const id = actionBtn.getAttribute("data-id");

  if (action === "delete") {
    deleteJob(id);
    return;
  }

  if (action === "toggle-status") {
    const status = actionBtn.getAttribute("data-status");
    toggleStatus(id, status);
    return;
  }
});

setTab("all");
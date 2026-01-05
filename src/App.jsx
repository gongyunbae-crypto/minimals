import React, { useState, useMemo } from "react";
import {
  Mic,
  Settings,
  Disc,
  Calendar,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Clock,
  Youtube,
  Music,
  Plus,
  Trash2,
} from "lucide-react";
import { differenceInDays, isPast, isToday, parseISO } from "date-fns";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Mock Data
const INITIAL_DATA = [
  {
    id: "1",
    artist: "뉴진스 (NewJeans)",
    title: "Supernatural",
    recordingDate: "2025-12-24",
    releaseGoal: "2026-01-15",
    checklist: {
      paymentComplete: true,
      fileTransfer: true,
      recordingDateConfirmed: true,
      recording: true,
      mixing: false,
      distributionData: false,
      distributionRequest: false,
    },
    releaseLinks: {
      youtube: "",
      melon: "",
    },
  },
  {
    id: "2",
    artist: "아이브 (IVE)",
    title: "Accendio",
    recordingDate: "2025-12-20",
    releaseGoal: "2025-12-30",
    checklist: {
      paymentComplete: true,
      fileTransfer: true,
      recordingDateConfirmed: true,
      recording: true,
      mixing: true,
      distributionData: true,
      distributionRequest: false,
    },
    releaseLinks: {
      youtube: "https://youtube.com",
      melon: "https://melon.com",
    },
  },
  {
    id: "3",
    artist: "에스파 (aespa)",
    title: "Armageddon",
    recordingDate: "",
    releaseGoal: "",
    checklist: {
      paymentComplete: false,
      fileTransfer: true,
      recordingDateConfirmed: false,
      recording: false,
      mixing: false,
      distributionData: false,
      distributionRequest: false,
    },
    releaseLinks: {
      youtube: "",
      melon: "",
    },
  },
];

const CHECKLIST_LABELS = [
  { key: "paymentComplete", label: "결제 완료" },
  { key: "fileTransfer", label: "파일 전송 완료" },
  { key: "recordingDateConfirmed", label: "녹음일 확정" },
  { key: "recording", label: "녹음 완료" },
  { key: "mixing", label: "믹싱 완료" },
  { key: "distributionData", label: "자료 준비 완료" },
  { key: "distributionRequest", label: "유통 접수" },
];

export default function App() {
  const [projects, setProjects] = useState(INITIAL_DATA);
  const [filter, setFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "releaseGoal",
    direction: "asc",
  });

  function isAllDone(project) {
    return Object.values(project.checklist).every((v) => v === true);
  }

  const stats = useMemo(() => {
    const recordingPending = projects.filter(
      (p) => !p.checklist.recording
    ).length;
    const mixingInProgress = projects.filter(
      (p) => p.checklist.recording && !p.checklist.mixing
    ).length;
    const releasedTotal = projects.filter((p) => isAllDone(p)).length;

    return { recordingPending, mixingInProgress, releasedTotal };
  }, [projects]);

  function getProgress(project) {
    const total = Object.keys(project.checklist).length;
    const done = Object.values(project.checklist).filter((v) => v).length;
    return Math.round((done / total) * 100);
  }

  const filteredProjects = useMemo(() => {
    let list = [...projects];

    if (filter === "working") {
      list = list.filter((p) => !isAllDone(p));
    } else if (filter === "done") {
      list = list.filter((p) => isAllDone(p));
    }

    list.sort((a, b) => {
      const valA = a[sortConfig.key] || "9999-99-99";
      const valB = b[sortConfig.key] || "9999-99-99";
      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [projects, filter, sortConfig]);

  const toggleCheck = (projectId, key) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, checklist: { ...p.checklist, [key]: !p.checklist[key] } }
          : p
      )
    );
  };

  const updateDate = (projectId, key, value) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, [key]: value } : p))
    );
  };

  const deleteProject = (projectId) => {
    // Debugging point
    const confirmed = window.confirm("정말로 이 프로젝트를 삭제하시겠습니까?");
    if (confirmed) {
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    }
  };

  const addNewProject = () => {
    const newId = (projects.length + 1).toString();
    const newProject = {
      id: newId,
      artist: "신규 아티스트",
      title: "신규 곡명",
      recordingDate: "",
      releaseGoal: "",
      checklist: {
        paymentComplete: false,
        fileTransfer: false,
        recordingDateConfirmed: false,
        recording: false,
        mixing: false,
        distributionData: false,
        distributionRequest: false,
      },
      releaseLinks: {
        youtube: "",
        melon: "",
      },
    };
    setProjects([newProject, ...projects]);
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            해시뮤직 미니멀 싱글 현황 관리
          </h1>
          <p className="text-slate-400 mt-2">
            팀원들과 실시간으로 제작 진행 상황을 공유하세요.
          </p>
        </div>
        <button
          onClick={addNewProject}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded-lg font-medium"
        >
          <Plus size={18} /> 새 프로젝트 추가
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={<Mic className="text-pink-400" />}
          label="녹음 대기 중"
          value={stats.recordingPending}
          sub="스튜디오 일정 확인 필요"
        />
        <StatCard
          icon={<Settings className="text-blue-400" />}
          label="믹싱/마스터링 진행 중"
          value={stats.mixingInProgress}
          sub="최종 음원 확정 단계"
        />
        <StatCard
          icon={<Disc className="text-amber-400" />}
          label="발매 완료된 곡"
          value={stats.releasedTotal}
          sub="총 발매 완료 프로젝트"
        />
      </div>

      <div className="flex justify-between items-center bg-slate-900/50 p-2 rounded-xl border border-slate-800">
        <div className="flex gap-1">
          <FilterTab active={filter === "all"} onClick={() => setFilter("all")}>
            전체
          </FilterTab>
          <FilterTab
            active={filter === "working"}
            onClick={() => setFilter("working")}
          >
            작업 중
          </FilterTab>
          <FilterTab
            active={filter === "done"}
            onClick={() => setFilter("done")}
          >
            발매 완료
          </FilterTab>
        </div>
        <div className="flex items-center gap-4 px-4">
          <span className="text-sm text-slate-500">정렬 기준:</span>
          <button
            className="text-sm font-medium hover:text-blue-400 transition-colors flex items-center gap-1"
            onClick={() =>
              setSortConfig({
                key: "releaseGoal",
                direction: sortConfig.direction === "asc" ? "desc" : "asc",
              })
            }
          >
            발매일{" "}
            {sortConfig.key === "releaseGoal" &&
              (sortConfig.direction === "asc" ? (
                <ChevronUp size={14} />
              ) : (
                <ChevronDown size={14} />
              ))}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/50">
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap">
                곡명
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap">
                아티스트
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm">
                진행률
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap">
                녹음 예정일
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap">
                발매일
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm">
                체크리스트
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap">
                결과물
              </th>
              <th className="p-4 font-semibold text-slate-400 text-sm whitespace-nowrap text-center">
                삭제
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                onCheck={toggleCheck}
                onDateUpdate={updateDate}
                onDelete={deleteProject}
                isDone={isAllDone(project)}
                progress={getProgress(project)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-all group">
      <div className="flex justify-between items-start">
        <div className="p-3 bg-slate-800 rounded-xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="text-3xl font-bold">{value}</span>
      </div>
      <div className="mt-4">
        <p className="text-slate-400 font-medium">{label}</p>
        <p className="text-xs text-slate-500 mt-1">{sub}</p>
      </div>
    </div>
  );
}

function FilterTab({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-2 rounded-lg text-sm font-medium transition-all",
        active
          ? "bg-slate-800 text-white shadow-lg"
          : "text-slate-500 hover:text-slate-300"
      )}
    >
      {children}
    </button>
  );
}

function ProjectRow({
  project,
  onCheck,
  onDateUpdate,
  onDelete,
  isDone,
  progress,
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const recordingDate = project.recordingDate
    ? parseISO(project.recordingDate)
    : null;
  const releaseGoal = project.releaseGoal
    ? parseISO(project.releaseGoal)
    : null;

  const recordingDDay = recordingDate
    ? differenceInDays(recordingDate, today)
    : null;
  const releaseDDay = releaseGoal ? differenceInDays(releaseGoal, today) : null;

  const isRecordingOverdue =
    recordingDate &&
    isPast(recordingDate) &&
    !isToday(recordingDate) &&
    !project.checklist.recording;
  const isReleaseOverdue =
    releaseGoal && isPast(releaseGoal) && !isToday(releaseGoal) && !isDone;

  return (
    <tr
      className={cn(
        "border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group",
        isDone && "opacity-60 grayscale-[0.5]"
      )}
    >
      <td className="p-4 min-w-[150px]">
        <div className="font-bold text-white flex items-center gap-2">
          {project.title}
          {isDone && (
            <span className="bg-green-500/10 text-green-500 text-[10px] px-2 py-0.5 rounded-full border border-green-500/20 whitespace-nowrap">
              발매 완료
            </span>
          )}
        </div>
      </td>
      <td className="p-4 min-w-[120px]">
        <div className="text-sm text-slate-400">{project.artist}</div>
      </td>
      <td className="p-4 w-[120px]">
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-[10px] font-medium text-slate-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-500 ease-out",
                isDone ? "bg-green-500" : "bg-blue-500"
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </td>
      <td className="p-4 min-w-[160px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 relative">
            <Calendar size={14} className="text-slate-500" />
            <input
              type="date"
              value={project.recordingDate}
              onChange={(e) =>
                onDateUpdate(project.id, "recordingDate", e.target.value)
              }
              className={cn(
                "bg-transparent text-xs outline-none focus:ring-1 focus:ring-blue-500 rounded p-1 w-28",
                !project.recordingDate
                  ? "text-slate-500"
                  : isRecordingOverdue
                  ? "text-red-500 font-bold"
                  : "text-white"
              )}
            />
            {!project.recordingDate && (
              <span className="absolute left-7 top-1/2 -translate-y-1/2 pointer-events-none text-[11px] text-slate-500">
                미예정
              </span>
            )}
          </div>
          <DDayBadge
            diff={recordingDDay}
            isDone={project.checklist.recording}
            hasDate={!!project.recordingDate}
          />
        </div>
      </td>
      <td className="p-4 min-w-[160px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 relative">
            <Clock size={14} className="text-slate-500" />
            <input
              type="date"
              value={project.releaseGoal}
              onChange={(e) =>
                onDateUpdate(project.id, "releaseGoal", e.target.value)
              }
              className={cn(
                "bg-transparent text-xs outline-none focus:ring-1 focus:ring-blue-500 rounded p-1 w-28",
                !project.releaseGoal
                  ? "text-slate-500"
                  : isReleaseOverdue
                  ? "text-red-500 font-bold"
                  : "text-white"
              )}
            />
            {!project.releaseGoal && (
              <span className="absolute left-7 top-1/2 -translate-y-1/2 pointer-events-none text-[11px] text-slate-500">
                미예정
              </span>
            )}
          </div>
          <DDayBadge
            diff={releaseDDay}
            isDone={isDone}
            hasDate={!!project.releaseGoal}
          />
        </div>
      </td>
      <td className="p-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 min-w-[300px]">
          {CHECKLIST_LABELS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => onCheck(project.id, key)}
              className={cn(
                "flex items-center gap-2 px-2 py-1 rounded-md text-[11px] transition-all border",
                project.checklist[key]
                  ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                  : "bg-slate-800/30 border-slate-700/50 text-slate-500 hover:border-slate-600"
              )}
            >
              {project.checklist[key] ? (
                <CheckCircle2 size={12} />
              ) : (
                <Circle size={12} />
              )}{" "}
              {label}
            </button>
          ))}
        </div>
      </td>
      <td className="p-4">
        <div className="flex gap-2">
          <LinkButton
            icon={<Youtube size={16} />}
            href={project.releaseLinks.youtube}
            color="hover:text-red-500"
          />
          <LinkButton
            icon={<Music size={16} />}
            href={project.releaseLinks.melon}
            color="hover:text-green-500"
          />
        </div>
      </td>
      {/* Delete */}
      <td className="p-4 text-center">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(project.id);
          }}
          className="p-2 rounded-lg text-red-500/70 hover:text-red-500 hover:bg-red-500/20 transition-all bg-red-500/5"
          title="삭제"
        >
          <Trash2 size={18} />
        </button>
      </td>
    </tr>
  );
}

function DDayBadge({ diff, isDone, hasDate }) {
  if (isDone)
    return (
      <div className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-slate-800 text-slate-500">
        Done
      </div>
    );
  if (!hasDate)
    return (
      <div className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-slate-800/50 text-slate-600">
        미예정
      </div>
    );
  return (
    <div
      className={cn(
        "text-[10px] px-1.5 py-0.5 rounded font-bold whitespace-nowrap",
        diff < 0
          ? "bg-red-500/20 text-red-500"
          : diff <= 7
          ? "bg-amber-500/20 text-amber-500"
          : "bg-blue-500/20 text-blue-400"
      )}
    >
      {diff < 0 ? `D+${Math.abs(diff)}` : diff === 0 ? "D-Day" : `D-${diff}`}
    </div>
  );
}

function LinkButton({ icon, href, color }) {
  const active = !!href;
  return (
    <a
      href={active ? href : undefined}
      target="_blank"
      className={cn(
        "p-2 rounded-lg transition-all border outline-none",
        active
          ? `bg-slate-800 border-slate-700 text-slate-300 ${color}`
          : "bg-slate-900 border-slate-800 text-slate-700 opacity-50 cursor-not-allowed"
      )}
    >
      {icon}
    </a>
  );
}

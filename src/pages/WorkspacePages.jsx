import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, BellRing, CheckCircle2, CircleDot, Clock3, Plus, Settings2, Sparkles, UserRound, Zap } from 'lucide-react'
import { issueApi } from '../lib/api'
import { Button } from '../components/ui'
import AssigneeList from "../components/AssigneeList";
const card = 'rounded-xl border border-slate-200/80 bg-white p-5 shadow-soft'

export function OverviewPage() {
  const [issues, setIssues] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { issueApi.getAll().then(setIssues).catch(() => setError('Could not load workspace metrics. Please refresh the page.')) }, [])
  const stats = useMemo(() => [
    { label: 'Total issues', value: issues.length, icon: Activity, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Open', value: issues.filter(x => x.status === 'open').length, icon: CircleDot, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'In progress', value: issues.filter(x => x.status === 'in_progress').length, icon: Clock3, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Completed', value: issues.filter(x => x.status === 'done').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ], [issues])
  return <div><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-[11px] font-semibold text-brand">TEAM WORKSPACE / TRACKLINE</p><h1 className="text-3xl font-bold tracking-tight text-slate-900">Overview</h1><p className="mt-1 text-sm text-slate-500">A quick look at what your team is working on.</p></div><Link to="/issues/new"><Button><Plus size={16}/> Create Issue</Button></Link></div>{error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">{stats.map(({label,value,icon:Icon,color,bg}) => <div key={label} className={card}><div className="flex items-center justify-between"><p className="text-xs font-medium text-slate-500">{label}</p><span className={`grid h-8 w-8 place-items-center rounded-lg ${bg} ${color}`}><Icon size={16}/></span></div><p className="mt-3 text-3xl font-bold text-slate-900">{value}</p></div>)}</div><div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]"><section className={card}><div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Recently updated issues</h2><p className="mt-1 text-xs text-slate-400">Latest items in your workspace</p></div><Link to="/issues" className="text-xs font-semibold text-brand hover:underline">View all <ArrowRight className="inline" size={13}/></Link></div><div className="divide-y divide-slate-100">{issues.slice(0,5).map(issue => <Link key={issue.id} to={`/issues/${issue.id}`} className="flex items-center justify-between gap-3 py-3"><span className="min-w-0"><span className="block truncate text-sm font-semibold text-slate-700">{issue.title}</span><span className="mt-1 block text-[11px] text-slate-400">TRK-{String(issue.id).padStart(3,'0')} · {issue.assignee}</span></span><span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold capitalize text-slate-600">{issue.status.replace('_',' ')}</span></Link>)}{!issues.length && <p className="py-8 text-center text-sm text-slate-400">No issues available yet.</p>}</div></section><section className={card}><h2 className="font-bold text-slate-900">Workspace shortcuts</h2><p className="mt-1 text-xs text-slate-400">Jump to the tools you use most.</p><div className="mt-4 space-y-2"><Shortcut to="/issues" icon={Activity} title="Browse all issues" description="Search, filter and prioritize work"/><Shortcut to="/activity" icon={BellRing} title="Activity feed" description="See recent workspace changes"/><Shortcut to="/automations" icon={Zap} title="Automations" description="Manage workflow helpers"/></div></section></div></div>
}
function Shortcut({to,icon:Icon,title,description}) { return <Link to={to} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 hover:border-indigo-200 hover:bg-indigo-50/40"><span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-50 text-brand"><Icon size={17}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-800">{title}</span><span className="mt-0.5 block text-[11px] text-slate-400">{description}</span></span><ArrowRight size={15} className="text-slate-300"/></Link> }

export function ActivityPage() {
  const [issues,setIssues] = useState([]); const [error,setError] = useState('')
  useEffect(() => { issueApi.getAll().then(setIssues).catch(() => setError('Unable to load activity. Try refreshing.')) }, [])
  return <div><PageHeading eyebrow="WORKSPACE" title="Activity" subtitle="Recent issue activity across your team."/>{error && <p role="alert" className="mb-4 text-sm text-rose-600">{error}</p>}<section className={card}><h2 className="mb-3 text-sm font-bold text-slate-800">Recent activity</h2>{issues.slice(0,12).map(issue => <div key={issue.id} className="flex gap-3 border-t border-slate-100 py-3"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-50 text-brand"><Activity size={15}/></span><div className="min-w-0"><p className="text-xs text-slate-700"><strong>{issue.assignee}</strong> is assigned to <Link className="font-semibold text-brand hover:underline" to={`/issues/${issue.id}`}>{issue.title}</Link></p><p className="mt-1 text-[10px] text-slate-400">Created {new Date(issue.createdAt).toLocaleString()} · Status: {issue.status.replace('_',' ')}</p></div></div>)}{!issues.length && !error && <p className="py-8 text-center text-sm text-slate-400">No activity yet.</p>}</section></div>
}

export function AutomationsPage() {
  const [enabled,setEnabled] = useState(() => { try { return JSON.parse(localStorage.getItem('trackline-automations') || '[true,false,true]') } catch { return [true,false,true] } })
  const rules = [{name:'Notify assignee on new issue',detail:'Show a notification when an issue is assigned.',icon:BellRing},{name:'Auto-close completed issues',detail:'Automatically archive issues marked as done.',icon:CheckCircle2},{name:'Daily workspace summary',detail:'Prepare a daily summary of open and in-progress issues.',icon:Sparkles}]
  function toggle(index) { const next = enabled.map((value,i) => i === index ? !value : value); setEnabled(next); localStorage.setItem('trackline-automations',JSON.stringify(next)) }
  return <div><PageHeading eyebrow="WORKSPACE TOOLS" title="Automations" subtitle="Turn simple workflow helpers on or off. Your preferences are saved in this browser."/><div className="space-y-3">{rules.map((rule,index) => {const Icon=rule.icon; return <section key={rule.name} className={`${card} flex flex-col gap-4 sm:flex-row sm:items-center`}><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-brand"><Icon size={19}/></span><div className="flex-1"><h2 className="text-sm font-bold text-slate-800">{rule.name}</h2><p className="mt-1 text-xs text-slate-500">{rule.detail}</p></div><button type="button" role="switch" aria-label={rule.name} aria-checked={enabled[index]} onClick={() => toggle(index)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled[index]?'bg-brand':'bg-slate-300'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${enabled[index]?'left-6':'left-1'}`}/></button><span className="w-14 text-right text-[10px] font-bold uppercase text-slate-400">{enabled[index]?'Enabled':'Paused'}</span></section>})}</div><p className="mt-4 text-xs text-slate-400">note: these switches save your local preferences; no external automation service is connected.</p></div>
}

export function ProfilePage() {
  const [name, setName] = useState(() => {
    try {
      const profile = JSON.parse(
        localStorage.getItem("trackline-profile") || "null"
      );
      return profile?.name || "Mallikarjun";
    } catch {
      return "Mallikarjun";
    }
  });

  const [role, setRole] = useState(() => {
    try {
      const profile = JSON.parse(
        localStorage.getItem("trackline-profile") || "null"
      );
      return profile?.role || "Frontend Engineer";
    } catch {
      return "Frontend Engineer";
    }
  });

  const [saved, setSaved] = useState(false);

  function save(e) {
    e.preventDefault();

    const updatedProfile = {
      name: name.trim() || "Mallikarjun",
      role: role.trim() || "Frontend Engineer",
    };

    // Save profile using the same key as Layout.jsx
    localStorage.setItem(
      "trackline-profile",
      JSON.stringify(updatedProfile)
    );

    // Notify Layout.jsx about profile changes
    window.dispatchEvent(
      new CustomEvent("trackline:profile-updated")
    );

    setName(updatedProfile.name);
    setRole(updatedProfile.role);
    setSaved(true);
  }

  return (
    <div>
      <PageHeading
        eyebrow="ACCOUNT"
        title="My profile"
        subtitle="Update the profile details displayed in your workspace."
      />

      <form
        onSubmit={save}
        className={`${card} box-border w-full min-w-0 max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-soft`}
      >
        <div className="mb-5 flex min-w-0 flex-wrap items-center gap-3">

          <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-100 font-bold text-amber-800">
            {name
              .split(" ")
              .map((x) => x[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </span>

          <div className="min-w-0 flex-1">
            <p className="break-words text-sm font-bold text-slate-800">
              {name}
            </p>

            <p className="text-xs text-slate-400">
              Profile information
            </p>
          </div>
        </div>

        <label
          htmlFor="profile-name"
          className="block text-xs font-semibold text-slate-700"
        >
          Display name
        </label>

        <input
          id="profile-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSaved(false);
          }}
          className="mt-2 box-border block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-400"
        />

        <label
          htmlFor="profile-role"
          className="mt-4 block text-xs font-semibold text-slate-700"
        >
          Role
        </label>

        <input
          id="profile-role"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setSaved(false);
          }}
          className="mt-2 box-border block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-400"
        />

        <Button type="submit" className="mt-4">
          Save profile
        </Button>

        {saved && (
          <p
            role="status"
            className="mt-2 text-xs font-medium text-emerald-600"
          >
            Profile saved successfully.
          </p>
        )}
      </form>
    </div>
  );
}

function PageHeading({eyebrow,title,subtitle}) { return <div className="mb-7"><p className="mb-2 text-[11px] font-semibold text-brand">{eyebrow}</p><h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1><p className="mt-1 text-sm text-slate-500">{subtitle}</p></div> }
export function WorkspacePage() {
  return (
    <div className="space-y-6">

      {/* Keep your existing Workspace content here */}

      <AssigneeList />

    </div>
  );
}
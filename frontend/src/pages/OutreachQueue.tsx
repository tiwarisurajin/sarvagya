import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Phone, Mail, MessageCircle, BriefcaseBusiness, ArrowRight, CheckCircle2, Clock3, XCircle, CalendarPlus } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { businesses } from "../data/businesses";

const QUEUE_KEY="sarvagya-contact-queues";
const STATUS_KEY="sarvagya-business-status";
const OUTCOME_KEY="sarvagya-contact-outcomes";
const channelMap:Record<string,{label:string;icon:any;description:string}>={
  "/make-calls":{label:"Calls",icon:Phone,description:"Businesses queued for phone outreach."},
  "/send-emails":{label:"Email",icon:Mail,description:"Businesses queued for email outreach."},
  "/whatsapp":{label:"WhatsApp",icon:MessageCircle,description:"Businesses queued for WhatsApp outreach."},
  "/linkedin":{label:"LinkedIn",icon:BriefcaseBusiness,description:"Businesses queued for LinkedIn outreach."},
};
const outcomes=["No answer","Connected","Interested","Not interested","Follow-up needed"];
function readQueues():Record<string,string[]>{try{return JSON.parse(localStorage.getItem(QUEUE_KEY)||"{}")}catch{return {}}}
function writeQueues(q:Record<string,string[]>) { localStorage.setItem(QUEUE_KEY,JSON.stringify(q)); }
function readStatus():Record<string,string>{try{return JSON.parse(localStorage.getItem(STATUS_KEY)||"{}")}catch{return {}}}
function writeStatus(s:Record<string,string>){localStorage.setItem(STATUS_KEY,JSON.stringify(s))}
function readOutcomes():Record<string,string>{try{return JSON.parse(localStorage.getItem(OUTCOME_KEY)||"{}")}catch{return {}}}
function writeOutcomes(s:Record<string,string>){localStorage.setItem(OUTCOME_KEY,JSON.stringify(s))}

export function OutreachQueue(){
  const location=useLocation(); const config=channelMap[location.pathname]||channelMap["/make-calls"]; const Icon=config.icon;
  const channel=config.label==="Calls"?"Call":config.label;
  const [queues,setQueues]=useState(readQueues); const [query,setQuery]=useState(""); const [outcome,setOutcome]=useState<Record<string,string>>(readOutcomes); const [status,setStatus]=useState<Record<string,string>>(readStatus); const [notice,setNotice]=useState("");
  const ids=Object.entries(queues).filter(([,channels])=>channels.includes(channel)).map(([id])=>id);
  const rows=useMemo(()=>businesses.filter(b=>ids.includes(b.id)).filter(b=>!query||`${b.name} ${b.primaryContact} ${b.industry} ${b.location}`.toLowerCase().includes(query.toLowerCase())),[ids.join("|"),query]);
  const remove=(id:string)=>{const next={...queues,[id]:(queues[id]||[]).filter(c=>c!==channel)}; if(!next[id]?.length) delete next[id]; setQueues(next);writeQueues(next)};
  return <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
    <div><div className="flex items-center gap-2"><h2 className="font-display text-2xl font-semibold tracking-tight">{config.label}</h2><Badge tone="primary">Contact Queue</Badge></div><p className="mt-1 text-[13px]" style={{color:"var(--ink-soft)"}}>{config.description} A business can appear here and in other contact queues at the same time.</p></div>
    <div className="grid gap-3 sm:grid-cols-3"><Stat label="Queued" value={String(ids.length)} icon={Clock3}/><Stat label="Completed" value="12" icon={CheckCircle2}/><Stat label="Follow-ups" value="7" icon={CalendarPlus}/></div>
    <Card padded={false}><div className="flex items-center gap-2 border-b p-4" style={{borderColor:"var(--line)"}}><Search size={15} style={{color:"var(--ink-faint)"}}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${config.label.toLowerCase()}…`} className="flex-1 bg-transparent text-[13px] outline-none"/></div>
      {rows.length===0?<div className="p-12 text-center"><Icon size={25} className="mx-auto" style={{color:"var(--ink-faint)"}}/><div className="mt-3 text-[13px] font-medium">No businesses in this queue yet</div><p className="mt-1 text-[12px]" style={{color:"var(--ink-soft)"}}>Go to Find Clients, click Contact on a business, and choose this channel.</p></div>:<div className="overflow-x-auto"><table className="w-full min-w-[950px] border-collapse text-[13px]"><thead><tr className="border-b text-left" style={{borderColor:"var(--line)",color:"var(--ink-faint)"}}>{["Business","Contact","Industry","Last activity","Outcome","Next step","Open"].map(h=><th key={h} className="px-4 py-3 text-[11.5px] font-medium">{h}</th>)}</tr></thead><tbody>{rows.map(b=><tr key={b.id} className="border-b last:border-0 hover:bg-[var(--line-soft)]" style={{borderColor:"var(--line-soft)"}}><td className="px-4 py-3"><Link to={`/businesses/${b.id}`} className="font-medium">{b.name}</Link><div className="text-[11px]" style={{color:"var(--ink-faint)"}}>{b.website}</div></td><td className="px-4">{b.primaryContact}</td><td className="px-4" style={{color:"var(--ink-soft)"}}>{b.industry}</td><td className="px-4" style={{color:"var(--ink-soft)"}}>{b.lastActivity}</td><td className="px-4"><select value={outcome[b.id]||""} onChange={e=>{const value=e.target.value;const next={...outcome,[b.id]:value};setOutcome(next);writeOutcomes(next);if(value==="Interested"){const ns={...status,[b.id]:"Potential Client"};setStatus(ns);writeStatus(ns);setNotice(`${b.name} moved to Potential Clients.`);setTimeout(()=>setNotice(""),2500)}}} className="rounded-lg border px-2.5 py-1.5 text-[12px]" style={{borderColor:"var(--line)",background:"var(--surface)"}}><option value="">Set outcome</option>{outcomes.map(x=><option key={x}>{x}</option>)}</select></td><td className="px-4">{outcome[b.id]==="Interested"?<span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{color:"var(--success)"}}><CheckCircle2 size={13}/> Potential Client</span>:outcome[b.id]==="No answer"||outcome[b.id]==="Follow-up needed"?<button className="flex items-center gap-1 text-[12px] font-medium" style={{color:"var(--primary)"}}><CalendarPlus size={13}/> Set follow-up</button>:outcome[b.id]?<span className="text-[12px]" style={{color:"var(--success)"}}>Logged</span>:<span style={{color:"var(--ink-faint)"}}>—</span>}</td><td className="px-4"><div className="flex items-center gap-1"><Link to={`/businesses/${b.id}`} className="rounded-lg border p-1.5" style={{borderColor:"var(--line)"}}><ArrowRight size={13}/></Link><button onClick={()=>remove(b.id)} title="Remove from this queue" className="rounded-lg border p-1.5" style={{borderColor:"var(--line)",color:"var(--ink-faint)"}}><XCircle size={13}/></button></div></td></tr>)}</tbody></table></div>}
    </Card>
    {notice&&<div className="fixed bottom-5 right-5 z-[120] rounded-xl px-4 py-3 text-[12.5px] font-medium text-white shadow-xl" style={{background:"var(--primary-dark)"}}>{notice}</div>}
  </div>
}
function Stat({label,value,icon:Icon}:{label:string;value:string;icon:any}){return <Card><div className="flex items-center justify-between"><div><div className="text-[11.5px]" style={{color:"var(--ink-faint)"}}>{label}</div><div className="mt-1 font-display text-2xl font-semibold">{value}</div></div><Icon size={17} style={{color:"var(--primary)"}}/></div></Card>}

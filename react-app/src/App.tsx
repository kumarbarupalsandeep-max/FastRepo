import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";

const apps = [
  ["writer-studio","Writer Studio","Documents"],["grid-studio","Grid Studio","Documents"],["presentation-studio","Presentation Studio","Documents"],
  ["mail-desk","Mail Desk","Collaboration"],["notes-studio","Notes Studio","Documents"],["cloud-files","Cloud Files","Collaboration"],
  ["team-chat","Team Chat","Collaboration"],["form-builder","Form Builder","Collaboration"],["plan-board","Plan Board","Planning"],
  ["data-lists","Data Lists","Planning"],["shared-canvas","Shared Canvas","Collaboration"],["team-portal","Team Portal","Collaboration"],
  ["booking-desk","Booking Desk","Planning"],["video-studio","Video Studio","Media & design"],["design-canvas","Design Canvas","Media & design"],
  ["media-library","Media Library","Media & design"],["story-builder","Story Builder","Media & design"],["diagram-studio","Diagram Studio","Documents"],
  ["idea-board","Whiteboard","Collaboration"],["project-timeline","Project Timeline","Planning"],["data-manager","Data Manager","Documents"],
  ["insight-dashboard","Insight Dashboard","Automation & data"],["app-builder","App Builder","Automation & data"],["flow-builder","Flow Builder","Automation & data"],
  ["smart-assistant","AI Companion","Automation & data"],["safety-center","Safety Centre","Security & devices"],["device-center","Device Centre","Security & devices"],
  ["community-feed","Community Feed","Collaboration"],["focus-insights","Focus Insights","Planning"],["room-planner","Room Planner","Planning"],
  ["page-builder","Page Builder","Automation & data"],["publication-studio","Publication Studio","Documents"],["mail-operations","Mail Service Desk","Collaboration"],
  ["identity-center","Identity Centre","Security & devices"],["customer-desk","Customer Desk","Planning"],["daylight-planner","Daylight Planner","Planning"],
  ["archive-vault","Archive Vault","Security & devices"],["backup-center","Backup Centre","Security & devices"],["browse-studio","Browse Studio","Collaboration"],
  ["writing-assistant","Writing Assistant","Documents"],["endpoint-center","Endpoint Desk","Security & devices"],["mobility-center","Mobility Centre","Security & devices"],
  ["mobile-hub","Mobile Hub","Collaboration"],["assistant-workspace","Assistant Workspace","Automation & data"],["device-settings","Device Settings","Security & devices"],
  ["virtual-desktop","Virtual Desktop","Security & devices"],["cloud-safety","Cloud App Safety","Security & devices"],["business-safety","Business Protection","Security & devices"],
  ["endpoint-safety","Endpoint Protection","Security & devices"],["identity-safety","Identity Protection","Security & devices"],["mail-safety","Mail Protection","Security & devices"],
  ["business-files","Business Files","Collaboration"]
] as const;

function Launcher() {
  return <main className="page"><header><p className="eyebrow">FASTREPO · REACT MIGRATION</p><h1>Choose a workspace</h1><p>React + TypeScript foundation. App-specific feature screens are being migrated in verified batches.</p></header><section className="app-grid">{apps.map(([slug,name,group])=><Link className="app-card" key={slug} to={"/app/"+slug}><span>{group}</span><strong>{name}</strong><small>Open workspace →</small></Link>)}</section></main>;
}
function Workspace() {
  const { slug } = useParams();
  const item = apps.find(([id])=>id===slug);
  if (!item) return <Navigate to="/" replace />;
  return <main className="page"><Link to="/">← All apps</Link><p className="eyebrow">{item[2]}</p><h1>{item[1]}</h1><p className="notice">Migration shell only — this app's dedicated modules and backend workflows are not implemented yet.</p><section className="panel"><h2>Workspace setup</h2><p>Its app-specific page plan is recorded in APP-PAGE-MODULE-MATRIX.md.</p><p>Shared services (authentication, API, database and permissions) will be connected in later implementation stages.</p></section></main>;
}
export default function App() { return <Routes><Route path="/" element={<Launcher/>}/><Route path="/app/:slug" element={<Workspace/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>; }
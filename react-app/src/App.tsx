import { FormEvent, useEffect, useMemo, useState } from "react";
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

type Note = { id: string; title: string; body: string; updatedAt: string };
const NOTES_KEY = "fastrepo-notes-studio-v1";
function readNotes(): Note[] {
  try { const value = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function NotesStudio() {
  const [notes,setNotes] = useState<Note[]>(readNotes);
  const [selected,setSelected] = useState<string | null>(null);
  const [query,setQuery] = useState("");
  const [title,setTitle] = useState("");
  const [body,setBody] = useState("");
  useEffect(()=>{ localStorage.setItem(NOTES_KEY,JSON.stringify(notes)); },[notes]);
  const filtered = useMemo(()=>notes.filter(n=>(n.title+" "+n.body).toLowerCase().includes(query.toLowerCase())),[notes,query]);
  function openNote(note: Note) { setSelected(note.id); setTitle(note.title); setBody(note.body); }
  function createNote() { const note={id:crypto.randomUUID(),title:"Untitled note",body:"",updatedAt:new Date().toISOString()}; setNotes(n=>[note,...n]); openNote(note); }
  function saveNote(e:FormEvent) { e.preventDefault(); if(!selected) return; setNotes(n=>n.map(note=>note.id===selected?{...note,title:title.trim()||"Untitled note",body,updatedAt:new Date().toISOString()}:note)); }
  function removeNote(id:string) { setNotes(n=>n.filter(note=>note.id!==id)); if(selected===id){setSelected(null);setTitle("");setBody("");} }
  const active=notes.find(n=>n.id===selected);
  return <main className="page">
    <Link to="/">← All apps</Link>
    <header><p className="eyebrow">DOCUMENTS · NOTES</p><h1>Notes Studio</h1><p>Create, search, edit and organize personal notes. Changes are saved in this browser.</p></header>
    <div className="notes-layout">
      <aside className="panel notes-sidebar"><div className="notes-toolbar"><input aria-label="Search notes" placeholder="Search notes…" value={query} onChange={e=>setQuery(e.target.value)}/><button onClick={createNote}>＋ New note</button></div>
      <div className="notes-list">{filtered.map(note=><button className={"note-row "+(selected===note.id?"selected":"")} key={note.id} onClick={()=>openNote(note)}><strong>{note.title||"Untitled note"}</strong><span>{note.body.slice(0,90)||"No content yet"}</span><small>{new Date(note.updatedAt).toLocaleString()}</small></button>)}{filtered.length===0&&<p className="muted">No matching notes. Create a note to get started.</p>}</div></aside>
      <section className="panel note-editor">{active?<form onSubmit={saveNote}><div className="editor-actions"><span className="muted">Edited {new Date(active.updatedAt).toLocaleString()}</span><button type="button" className="danger" onClick={()=>removeNote(active.id)}>Delete</button><button type="submit">Save note</button></div><input className="note-title" aria-label="Note title" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Note title"/><textarea aria-label="Note content" value={body} onChange={e=>setBody(e.target.value)} placeholder="Start writing…" rows={18}/></form>:<div className="empty-editor"><h2>Your notes, in one place</h2><p>Select a note or create a new one to begin.</p><button onClick={createNote}>Create your first note</button></div>}</section>
    </div>
    <p className="notice">Prototype limitation: notes are stored in this browser's localStorage. They are not yet synced to a central backend or shared across devices.</p>
  </main>;
}
function Launcher() { return <main className="page"><header><p className="eyebrow">FASTREPO · REACT MIGRATION</p><h1>Choose a workspace</h1><p>React + TypeScript foundation. Dedicated workspace implementation is in progress.</p></header><section className="app-grid">{apps.map(([slug,name,group])=><Link className="app-card" key={slug} to={"/app/"+slug}><span>{group}</span><strong>{name}</strong><small>Open workspace →</small></Link>)}</section></main>; }
function Workspace() {
  const {slug}=useParams(); const item=apps.find(([id])=>id===slug);
  if(!item) return <Navigate to="/" replace/>;
  if(slug==="notes-studio") return <NotesStudio/>;
  return <main className="page"><Link to="/">← All apps</Link><p className="eyebrow">{item[2]}</p><h1>{item[1]}</h1><p className="notice">Migration shell only — this app's dedicated modules and backend workflows are not implemented yet.</p><section className="panel"><h2>Workspace setup</h2><p>Its app-specific page plan is recorded in APP-PAGE-MODULE-MATRIX.md.</p><p>Shared services (authentication, API, database and permissions) will be connected in later implementation stages.</p></section></main>;
}
export default function App(){return <Routes><Route path="/" element={<Launcher/>}/><Route path="/app/:slug" element={<Workspace/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;}

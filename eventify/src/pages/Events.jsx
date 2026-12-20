import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventCard from "../components/EventCard";
import { useEvents } from "../context/EventContext";
import "./Events.css";
export default function Events() {
  const {events}=useEvents(); const [params,setParams]=useSearchParams();
  const [search,setSearch]=useState(""); const [category,setCategory]=useState(params.get("category")||"");
  const [date,setDate]=useState(""); const [sort,setSort]=useState("popular");
  const categories=[...new Set(events.map(ev=>ev.category))];
  const filtered=useMemo(()=>{let list=events.filter(ev=>(!search||ev.name.toLowerCase().includes(search.toLowerCase()))&&(!category||ev.category===category)&&(!date||ev.date===date));if(sort==="low")list=[...list].sort((a,b)=>a.price-b.price);if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price);if(sort==="date")list=[...list].sort((a,b)=>new Date(a.date)-new Date(b.date));return list;},[events,search,category,date,sort]);
  const updateCategory=(value)=>{setCategory(value);setParams(value?{category:value}:{})};
  return <>
    <section className="page-banner events-banner"><div className="container"><span>DISCOVER EXPERIENCES</span><h1>Upcoming Events</h1><p>Find the perfect event and make it unforgettable.</p></div></section>
    <section className="section"><div className="container"><div className="event-filters"><input placeholder="Search events..." value={search} onChange={e=>setSearch(e.target.value)}/><select value={category} onChange={e=>updateCategory(e.target.value)}><option value="">All Categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><input type="date" value={date} onChange={e=>setDate(e.target.value)} /><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="date">Date</option></select></div><div className="results-label">{filtered.length} events found</div><div className="event-grid">{filtered.map(ev=><EventCard event={ev} key={ev.id}/>)}</div>{filtered.length===0&&<div className="empty-state">No events match your filters.</div>}</div></section>
  </>;
}

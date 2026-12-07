import {useEffect,useRef} from 'react';
export function Notice({error,success}){return <>{error&&<p role="alert" className="notice error">{error}</p>}{success&&<p role="status" className="notice success">{success}</p>}</>;}
export function Modal({title,onClose,children}){const ref=useRef(null);useEffect(()=>{const el=ref.current;el.showModal();return()=>el.close();},[]);return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose();}} className="modal"><div className="flex justify-between items-center mb-5"><h2 className="text-xl font-bold">{title}</h2><button type="button" className="secondary" onClick={onClose} aria-label="Close dialog">×</button></div>{children}</dialog>;}
export function Empty({children}){return <div className="panel text-center text-slate-500 py-12">{children}</div>;}
export function Loading(){return <p role="status" className="panel">Loading…</p>;}
export const statuses=['todo','in-progress','done'];export const priorities=['low','medium','high'];export const statusLabel=s=>({'todo':'To do','in-progress':'In progress','done':'Done'}[s]||s);

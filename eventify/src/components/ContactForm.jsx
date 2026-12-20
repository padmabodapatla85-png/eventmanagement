import { useState } from "react";
import { toast } from "react-toastify";
import "./ContactForm.css";
export default function ContactForm() {
  const [form,setForm]=useState({name:"",email:"",phone:"",subject:"",message:""});
  const submit=(e)=>{e.preventDefault();if(Object.values(form).some(v=>!v.trim()))return toast.error("Please complete every field.");toast.success("Your message has been sent!");setForm({name:"",email:"",phone:"",subject:"",message:""});}
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid"><label>Full Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email Address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone Number<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label></div>
    <label>Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="btn btn-primary" type="submit">Send Message</button>
  </form>;
}

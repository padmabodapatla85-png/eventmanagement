import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "./LoginForm.css";

export default function LoginForm() {
  const [form,setForm]=useState({email:"",password:"",remember:false});
  const {login}=useAuth(); const navigate=useNavigate();
  const submit=(e)=>{e.preventDefault();if(!form.email||!form.password)return toast.error("Please enter email and password.");if(login(form.email,form.password)){toast.success("Welcome back!");navigate(form.email==="admin@eventify.com"?"/admin":"/");}else toast.error("Invalid email or password.");};
  return <form className="auth-form" onSubmit={submit}><h1>Welcome Back</h1><p>Sign in to manage your events and bookings.</p><label>Email Address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Enter your password"/></label><div className="form-options"><label><input type="checkbox" checked={form.remember} onChange={e=>setForm({...form,remember:e.target.checked})}/> Remember Me</label><a href="#forgot">Forgot Password?</a></div><button className="btn btn-primary full-btn" type="submit">Login</button><div className="auth-switch">New to Eventify? <Link to="/register">Create Account</Link></div></form>;
}

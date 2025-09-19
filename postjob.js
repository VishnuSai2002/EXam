import { useState } from "react";
import API from "../api";

export default function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [requirements, setReq] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [posterId, setPosterId] = useState("");

  const submit = async e => {
    e.preventDefault();
    await API.post("/jobs", {
      title,
      description,
      requirements,
      expiresAt,
      poster: { id: posterId }
    });
    alert("Job posted!");
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 w-full"/>
      <textarea placeholder="Description" value={description} onChange={e=>setDesc(e.target.value)} className="border p-2 w-full"/>
      <textarea placeholder="Requirements" value={requirements} onChange={e=>setReq(e.target.value)} className="border p-2 w-full"/>
      <input type="datetime-local" value={expiresAt} onChange={e=>setExpiresAt(e.target.value)} className="border p-2 w-full"/>
      <input placeholder="Poster User ID" value={posterId} onChange={e=>setPosterId(e.target.value)} className="border p-2 w-full"/>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Post Job</button>
    </form>
  );
}

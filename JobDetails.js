import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import BidForm from "./BidForm";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [bids, setBids] = useState([]);

  useEffect(() => {
    API.get(`/jobs/${id}`).then(res => setJob(res.data));
    API.get(`/bids/job/${id}`).then(res => setBids(res.data));
  }, [id]);

  if (!job) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{job.title}</h2>
      <p>{job.description}</p>
      <p>Status: {job.status}</p>

      <h3 className="font-bold mt-4">Bids</h3>
      <ul className="list-disc pl-6">
        {bids.map(b => (
          <li key={b.id}>₹{b.amount} by {b.bidder.name}</li>
        ))}
      </ul>

      {job.status === "open" && <BidForm jobId={id} />}
    </div>
  );
}

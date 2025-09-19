import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/jobs/recent").then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Recent Jobs</h2>
      <ul className="space-y-3">
        {jobs.map(job => (
          <li key={job.id} className="p-3 bg-white rounded shadow">
            <Link to={`/jobs/${job.id}`} className="text-blue-600">
              {job.title}
            </Link>
            <p>Status: {job.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

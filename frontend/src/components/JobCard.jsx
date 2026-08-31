function JobCard({ job }) {

    return (

        <div className="job-card-body">

            <h3>{job.title}</h3>

            <p className="job-card-company">{job.company}</p>

            <p className="job-card-meta">
                {job.location}
                {job.salary ? ` \u00b7 \u20b9${job.salary.toLocaleString()}` : ""}
            </p>

        </div>

    );

}

export default JobCard;

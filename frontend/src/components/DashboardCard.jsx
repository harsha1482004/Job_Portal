function DashboardCard({ title, value }) {
    return (
        <div className="dashboard-card">
            <h3>{title}</h3>
            <p className="dashboard-card-value">{value}</p>
        </div>
    );
}

export default DashboardCard;

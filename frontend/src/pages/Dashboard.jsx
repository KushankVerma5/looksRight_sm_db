import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import api from "../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get(
        "/dashboard/stats"
      );

      setStats(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-5xl font-bold mb-10">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-8">
        <StatCard
          title="Schools"
          value={stats.totalSchools}
        />

        <StatCard
          title="Students"
          value={stats.totalStudents}
        />

        <StatCard
          title="Teachers"
          value={stats.totalTeachers}
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import SchoolCard from "../components/SchoolCard";
import api from "../services/api";

const Schools = () => {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await api.get(
        "/schools/listSchools"
      );

      setSchools(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-5xl font-bold mb-10">
        Schools
      </h1>

      <div className="grid grid-cols-3 gap-8">
        {schools.map((school) => (
          <SchoolCard
            key={school.id}
            school={school}
          />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Schools;
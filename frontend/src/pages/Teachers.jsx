import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const Teachers = () => {

  const [teachers, setTeachers] = useState([]);

  const [formData, setFormData] = useState({
    school_id: "",
    name: "",
    subject: "",
    email: "",
    phone: "",
    experience: "",
  });

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {

    try {

      const response = await api.get(
        "/teachers"
      );

      setTeachers(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/teachers",
        formData
      );

      setFormData({
        school_id: "",
        name: "",
        subject: "",
        email: "",
        phone: "",
        experience: "",
      });

      fetchTeachers();

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {

    try {

      await api.delete(
        `/teachers/${id}`
      );

      fetchTeachers();

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <DashboardLayout>

      <h1 className="text-5xl font-bold mb-10">
        Teachers
      </h1>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="
        bg-[#541f5b]
        p-8
        rounded-3xl
        mb-10"
      >

        <div className="
        grid
        grid-cols-3
        gap-6">

          <input
            type="number"
            name="school_id"
            placeholder="School ID"
            value={formData.school_id}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

          <input
            type="text"
            name="name"
            placeholder="Teacher Name"
            value={formData.name}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

          <input
            type="number"
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            className="
            p-4
            rounded-xl
            text-black"
          />

        </div>

        <button
          className="
          mt-8
          bg-white
          text-black
          px-8
          py-4
          rounded-xl
          font-bold"
        >

          Add Teacher

        </button>

      </form>

      {/* TEACHERS LIST */}

      <div className="
      grid
      grid-cols-3
      gap-8">

        {teachers.map((teacher) => (

          <div
            key={teacher.id}
            className="
            bg-[#541f5b]
            p-8
            rounded-3xl"
          >

            <h2 className="
            text-3xl
            font-bold">

              {teacher.name}

            </h2>

            <p className="
            mt-4
            text-gray-300">

              {teacher.subject}

            </p>

            <p className="mt-2">
              {teacher.email}
            </p>

            <p className="mt-2">
              {teacher.phone}
            </p>

            <p className="mt-2">

              Experience:
              {" "}
              {teacher.experience}
              {" "}
              years

            </p>

            <button
              onClick={() =>
                handleDelete(teacher.id)
              }
              className="
              mt-6
              bg-red-500
              px-6
              py-3
              rounded-xl"
            >

              Delete

            </button>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
};

export default Teachers;
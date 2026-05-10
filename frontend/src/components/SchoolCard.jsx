const SchoolCard = ({ school }) => {
  return (
    <div className="bg-[#541f5b] rounded-3xl p-6">
      <img
        src={`http://localhost:3000/${school.image}`}
        alt="school"
        className="h-[200px] w-full object-cover rounded-2xl"
      />

      <h1 className="text-2xl font-bold mt-5">
        {school.name}
      </h1>

      <p className="mt-3 text-gray-300">
        {school.address}
      </p>

      <p className="mt-2">
        {school.city}, {school.state}
      </p>
    </div>
  );
};

export default SchoolCard;
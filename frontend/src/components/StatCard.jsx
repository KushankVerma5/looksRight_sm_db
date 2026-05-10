const StatCard = ({ title, value }) => {
  return (
    <div className="bg-[#541f5b] p-8 rounded-3xl w-full">
      <h2 className="text-xl text-gray-300">
        {title}
      </h2>

      <h1 className="text-5xl font-bold mt-4">
        {value}
      </h1>
    </div>
  );
};

export default StatCard;
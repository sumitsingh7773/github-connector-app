function Card({ title, desc }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-md transition">
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-gray-500 mt-1">{desc}</p>
    </div>
  );
}

export default Card;
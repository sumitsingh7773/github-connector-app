function Header({ onCreate }) {
  return (
    <div className="flex justify-between items-center bg-[#1E1B4B] text-white px-6 py-4">
      <h1 className="text-lg font-semibold">Knowledge Base</h1>

      <button
        onClick={onCreate}
        className="bg-[#4F46E5] px-4 py-2 rounded hover:opacity-90"
      >
        Create New
      </button>
    </div>
  );
}

export default Header;
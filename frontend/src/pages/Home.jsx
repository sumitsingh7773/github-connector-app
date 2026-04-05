import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Modal from "../components/Modal";

function Home() {
  const [open, setOpen] = useState(false);
  const [articles, setArticles] = useState([
    { title: "Getting Started", desc: "Learn basics" },
    { title: "API Guide", desc: "Understand APIs" },
    { title: "Troubleshooting", desc: "Fix issues" },
  ]);

  const addArticle = (newArticle) => {
    setArticles([...articles, newArticle]);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Header onCreate={() => setOpen(true)} />

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
            {articles.map((item, index) => (
              <Card key={index} title={item.title} desc={item.desc} />
            ))}
          </div>
        </div>
      </div>

      {open && (
        <Modal
          onClose={() => setOpen(false)}
          onCreate={addArticle}
        />
      )}
    </div>
  );
}

export default Home;
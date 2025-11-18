import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function AddPost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [document, setDocument] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("author", author);
    if (document) formData.append("document", document);

    api
      .post("/posts/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        alert("Post Created!");
        navigate("/");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container mt-4">
      <h2>Add New Post</h2>

      <form onSubmit={handleSubmit} className="mt-4">

        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea
            className="form-control"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Author</label>
          <input
            type="text"
            className="form-control"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Document</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setDocument(e.target.files[0])}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>

      </form>
    </div>
  );
}

export default AddPost;

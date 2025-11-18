import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [document, setDocument] = useState(null);

  useEffect(() => {
    api.get(`/posts/${id}/`).then((res) => {
      setTitle(res.data.title);
      setContent(res.data.content);
      setAuthor(res.data.author);
    });
  }, [id]);

  const updatePost = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("author", author);
    if (document) formData.append("document", document);

    api
      .put(`/posts/${id}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        alert("Post Updated!");
        navigate(`/post/${id}`);
      });
  };

  return (
    <div className="container mt-4">
      <h2>Edit Post</h2>

      <form onSubmit={updatePost} className="mt-4">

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
          <label className="form-label">Change Document (optional)</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setDocument(e.target.files[0])}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Update
        </button>

      </form>

    </div>
  );
}

export default EditPost;

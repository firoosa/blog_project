import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    api.get(`/posts/${id}/`)
      .then((res) => setPost(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const deletePost = () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    api.delete(`/posts/${id}/`)
      .then(() => {
        alert("Post deleted successfully!");
        navigate("/");
      })
      .catch((err) => console.error(err));
  };

  if (!post) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">

      <div className="card shadow-lg border-0">
        {/* Image Section */}
        {post.document && (
          <img
            src={post.document}
            className="card-img-top"
            style={{ maxHeight: "300px", objectFit: "cover" }}
            alt="Post Document"
          />
        )}

        <div className="card-body">

          {/* Title + Badge */}
          <h2 className="card-title fw-bold mb-2">{post.title}</h2>

          <span className="badge bg-secondary mb-3">
            By {post.author}
          </span>

          {/* Content */}
          <p className="card-text fs-5" style={{ whiteSpace: "pre-wrap" }}>
            {post.content}
          </p>

          {/* View Document */}
{/*           {post.document && ( */}
{/*             <a */}
{/*               href={post.document} */}
{/*               target="_blank" */}
{/*               rel="noreferrer" */}
{/*               className="btn btn-outline-info mb-3" */}
{/*             > */}
{/*               📄 View Full Document */}
{/*             </a> */}
{/*           )} */}

          <hr />

          {/* Buttons Section */}
          <div className="d-flex gap-3">
            <button
              onClick={() => navigate(`/edit-post/${id}`)}
              className="btn btn-warning px-4"
            >
              ✏️ Edit Post
            </button>

            <button
              onClick={deletePost}
              className="btn btn-danger px-4"
            >
              🗑 Delete Post
            </button>

            <button
              onClick={() => navigate("/")}
              className="btn btn-outline-secondary px-4"
            >
              ⬅ Back to Posts
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default PostDetail;

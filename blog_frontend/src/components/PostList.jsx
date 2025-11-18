import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import Hero from "./Hero";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts/")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (

    <div>
            <Hero />
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>All Posts</h2>
        <Link to="/add-post" className="btn btn-success">
          + Add Post
        </Link>
      </div>

      <div className="row">
        {posts.map((post) => (
          <div className="col-md-4 mb-4" key={post.id}>
            <div className="card shadow-sm">

              {/* Show Image Correctly */}
              {post.document && (
                <img
                  src={post.document}
                  className="card-img-top"
                  alt="Post thumbnail"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}

              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="text-muted mb-2">
                  <strong>Author:</strong> {post.author}
                </p>

                <Link
                  to={`/post/${post.id}`}
                  className="btn btn-primary btn-sm w-100"
                >
                  View Details
                </Link>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default PostList;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import AddPost from "./components/AddPost";
import EditPost from "./components/EditPost";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        <Routes>
          {/* Show all posts */}
          <Route path="/" element={<PostList />} />

          {/* Single post view */}
          <Route path="/post/:id" element={<PostDetail />} />

          {/* Add new post */}
          <Route path="/add-post" element={<AddPost />} />

          {/* Edit post */}
          <Route path="/edit-post/:id" element={<EditPost />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;

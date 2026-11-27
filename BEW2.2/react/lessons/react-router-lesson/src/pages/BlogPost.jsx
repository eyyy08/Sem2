import { useParams, Link, Outlet, useNavigate } from "react-router";

function BlogPost() {
  let { id } = useParams();
//   use to get parameter, the parameter here is the number
  let navigate = useNavigate();

  const goBack = () => {
    navigate("/blog");
  };

  return (
    <div>
      <h1>Blog Post ID: {id}</h1>
      <p>This is the content for blog post {id}.</p>
      <Link to={`/blog/${id}/comments`}>View Comments</Link>
      <Outlet /> 
      {/* display whatever is nested inside the route */}
      {/* This is nested routing */}
      <div>
        {/* goback is a function */}
        <button onClick={goBack}>
          Back to Blog
        </button>
      </div>
    </div>
  );
}

export default BlogPost;
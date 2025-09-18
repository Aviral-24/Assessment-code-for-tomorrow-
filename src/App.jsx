
import { useEffect, useState, createContext, useContext } from "react";
import "./App.css";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [pages, setpages] = useState(1);
  const [search, setSearch] = useState(true);

  const perpages = 6;

  useEffect(() => {
 
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => setPosts(data))
        .finally(() => setSearch(false));
    }, 5000);
  }, []);

  const start = (pages - 1) * perpages;
  const end = start + perpages;
  const totalPages = Math.ceil(posts.length / perpages);
  const currentPosts = posts.slice(start, end);


  const removePosts = (id) => {
    const newPosts = posts.filter((post) => post.id !== id);
    setPosts(newPosts);

    if (currentPosts.length === 1 && pages > 1) {
      setpages(pages - 1);
    }
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        currentPosts,
        pages,
        totalPages,
        setpages,
        removePosts,
        search,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};


function PostCard({ post }) {
  const { removePosts } = useContext(PostContext);

  return (
    <div className="bg-white shadow-md rounded-lg p-4 relative hover:shadow-lg transition">
       <h2 className="text-lg font-bold mb-2">{post.title}</h2>
      <p className="text-gray-500">{post.body}</p>
       <img
       src={`https://picsum.photos/200/300?random=${post.id}`}
       alt="random"
       className="rounded-md mb-3.5 w-full h-40 object-cover" />
      <button className="absolute top-3 right-2 text-red-500 hover:text-red-7 py-1 px-3 rounded"
        onClick={() => removePosts(post.id)} > Delete</button>
     
    </div>
  );
}


function Page() {
  const { pages, totalPages, setpages } = useContext(PostContext);

  const page = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center mt-5 gap-1.5 flex-wrap" >
      <button className="px-3 py-2 border rounded hover:bg-gray-100" onClick={() => pages > 1 && setpages(pages - 1)}>PREV</button>

      {page.map((p) => (
        <button
          key={p}
          className={`px-3 py-2 border rounded ${pages === p ? "bg-blue-600 text-white":"hover:bg-gray-500"}`}
          onClick={() => setpages(p)}
        >
          {p}
        </button>
      ))}

      <button className="px-3 py-2 border rounded hover:bg-gray-500" onClick={() => pages < totalPages && setpages(pages + 1)}>
        NEXT
      </button>
    </div>
  );
}


function AppContent() {
  const { currentPosts, search } = useContext(PostContext);

  if (search) {
    return (
      <div  className="flex justify-center items-center h-screen text-2xl font-bold">Loading...</div>
    );
  }

  return (
    <div className="bg-gray-300 min-h-screen p-6">
      <div
       className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <Page />
    </div>
  );
}


export default function App() {
  return (
    <PostProvider>
      <AppContent />
    </PostProvider>
  );
}

import Blog from "./components/Blog.jsx";



export default function App() {
 /* const increment = () => {
  setCount(count + 1);
  console.log("Increment button clicked", count);
}

  const[count, setCount] = useState(0);

 return <div>
    <h1>{count}</h1>
    <button onClick={increment}>+</button>
   </div> */

const blogs = [
    {
      title: "First Blog Post",
      content: "This is the content of the first blog post."
    },
    {
      title: "Second Blog Post",
      content: "This is the content of the second blog post."
    },
    {
      title: "Third Blog Post",
      content: "This is the content of the third blog post."
    }
  ];

  return (
    <div>
      {blogs.map((blog, index) => (
        <Blog key={index} title={blog.title} content={blog.content} />
      ))}
    </div>
  );

}



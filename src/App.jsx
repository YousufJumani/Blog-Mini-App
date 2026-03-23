import { HashRouter, Link, Route, Routes, useParams } from 'react-router-dom'

const posts = [
  { id: '1', title: 'React Basics', body: 'Components and props introduction.' },
  { id: '2', title: 'State Management', body: 'Using useState effectively.' },
  { id: '3', title: 'Routing', body: 'Create SPA navigation with routes.' }
]

function List() {
  return <div className="grid">{posts.map((p) => <div className="card" key={p.id}><h3>{p.title}</h3><Link to={`/post/${p.id}`}>Read</Link></div>)}</div>
}

function Detail() {
  const { id } = useParams()
  // Match route parameter to a post from static data.
  const post = posts.find((p) => p.id === id)
  if (!post) return <p>Post not found.</p>
  return <div className="card"><h2>{post.title}</h2><p>{post.body}</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <div className="container">
        <h1>Blog Mini-App</h1>
        <Link to="/">All Posts</Link>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/post/:id" element={<Detail />} />
        </Routes>
      </div>
    </HashRouter>
  )
}

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const genres = ['Fiction','Non-Fiction','Self-Help','Education','Sci-Fi','Biography']

export default function AddBookPage({ onAdd }){
  const [mode, setMode] = useState('search') // 'search' or 'manual'
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  // manual fields
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [genre, setGenre] = useState(genres[0])
  const [status, setStatus] = useState('Wishlist')
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState(null)
  const [desc, setDesc] = useState('')

  useEffect(()=>{
    if(!coverFile) return
    const r = new FileReader()
    r.onload = ()=> setCoverPreview(r.result)
    r.readAsDataURL(coverFile)
  },[coverFile])

  async function doSearch(e){
    e && e.preventDefault()
    if(!q) return
    setLoading(true)
    try{
      const res = await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=12')
      const j = await res.json()
      const items = j.items || []
      setResults(items.map(it=>({ id:it.id, title:it.volumeInfo.title, author:(it.volumeInfo.authors||[]).join(', '), cover:(it.volumeInfo.imageLinks&&it.volumeInfo.imageLinks.thumbnail) || 'https://via.placeholder.com/150x200?text=Book', desc:it.volumeInfo.description||'' })))
    }catch(err){
      setResults([])
    }finally{
      setLoading(false)
    }
  }

  function addManual(e){
    e && e.preventDefault()
    const newBook = { title, author, genre, status, cover: coverPreview || 'https://via.placeholder.com/150x200?text=Book', desc, id:Date.now(), notes: [] }
    onAdd(newBook)
    setTitle(''); setAuthor(''); setCoverFile(null); setCoverPreview(null); setDesc('')
  }

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={()=>setMode('search')} className={`px-4 py-2 rounded ${mode==='search'?'bg-indigo-600 text-white':'border'}`}>Search Books</button>
          <button onClick={()=>setMode('manual')} className={`px-4 py-2 rounded ${mode==='manual'?'bg-indigo-600 text-white':'border'}`}>Add Manually</button>
        </div>

        {mode==='search' ? (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Search Books (Google Books)</h2>
            <form onSubmit={doSearch} className="flex gap-2 mb-4">
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title or author" className="flex-1 p-2 border rounded" />
              <button className="px-4 py-2 bg-indigo-600 text-white rounded">Search</button>
            </form>

            {loading ? <div>Searching...</div> : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.map(r=>(
                  <div key={r.id} className="p-3 rounded shadow book-card bg-white">
                    <img src={r.cover} className="w-full h-44 object-cover rounded" />
                    <div className="mt-2">
                      <div className="font-semibold">{r.title}</div>
                      <div className="text-xs opacity-70">{r.author}</div>
                      <div className="mt-2 flex gap-2">
                        <button onClick={()=>onAdd({...r,id:Date.now(),notes:[]})} className="px-3 py-2 rounded bg-gradient-to-r from-purple-500 to-indigo-600 text-white">Add</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Add Book Manually</h2>
            <form onSubmit={addManual} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Book title" className="px-4 py-3 rounded-lg border w-full" required />
                <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Author" className="px-4 py-3 rounded-lg border w-full" required />
              </div>

              <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Short description (optional)" className="w-full p-3 border rounded" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <select value={genre} onChange={e=>setGenre(e.target.value)} className="px-4 py-3 rounded-lg border">
                  {genres.map(g=> <option key={g}>{g}</option>)}
                </select>

                <select value={status} onChange={e=>setStatus(e.target.value)} className="px-4 py-3 rounded-lg border">
                  <option>Wishlist</option>
                  <option>Reading</option>
                  <option>Completed</option>
                </select>

                <label className="flex items-center gap-3">
                  <input type="file" accept="image/*" onChange={e=>setCoverFile(e.target.files[0])} className="hidden" id="coverInputManual" />
                  <label htmlFor="coverInputManual" className="px-4 py-3 rounded-lg border cursor-pointer">Upload Cover</label>
                  {coverPreview ? <img src={coverPreview} alt="preview" className="w-16 h-20 object-cover rounded-md" /> : <div className="w-16 h-20 bg-gray-100 rounded-md flex items-center justify-center text-xs opacity-60">No cover</div>}
                </label>
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" className="px-5 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold shadow">Add to Shelf</button>
                <button type="button" onClick={()=>{ setTitle(''); setAuthor(''); setCoverFile(null); setCoverPreview(null); setDesc('') }} className="px-4 py-2 rounded-lg border">Clear</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
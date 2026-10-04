import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookMarked, BookOpen, ChevronRight, ExternalLink, FolderOpen, Search } from 'lucide-react';

const librarySections = [
  { name: 'Urdu Literature', folders: ['Novels', 'Short Stories', 'Poetry', 'Essays & Columns', 'Literary Criticism', 'Travelogue', 'Autobiography'] },
  { name: 'English Literature', folders: ['Novels', 'Short Stories', 'Poetry', 'Essays & Columns', 'Literary Criticism', 'Travelogue', 'Autobiography'] },
  { name: 'Islamic Books', folders: ['Quran & Tafseer', 'Hadith', 'Seerah', 'Fiqh', 'Ethics & Spirituality', 'Comparative Religion'] },
  { name: 'Philosophy', folders: ['Western Philosophy', 'Islamic Philosophy', 'Eastern Philosophy', 'Political Philosophy', 'Philosophy of Religion', 'Philosophy of Life', 'Logic & Critical Thinking'] },
];

const availableBooks = {
  'Urdu Literature|Novels': [
    { title: 'Raakh', author: 'Mustansar Hussain Tarar', description: 'A novel now available in the Hope Digital Library collection.', file: '/library/urdu-literature/novels/raakh-by-mustansar-hussain-tarar.pdf' },
  ],
  'Urdu Literature|Poetry': [
    { title: 'Bang-e-Dra', author: 'Allama Muhammad Iqbal', description: 'A landmark collection of Urdu poetry.' },
    { title: 'Armughan-e-Hijaz', author: 'Allama Muhammad Iqbal', description: 'A celebrated final collection of Iqbal’s poetry.' },
    { title: 'Kulliyat-e-Faiz', author: 'Faiz Ahmed Faiz', description: 'Poetry by one of Urdu literature’s best-known poets.' },
  ],
  'Philosophy|Western Philosophy': [
    { title: 'Justice: What’s the Right Thing to Do?', author: 'Michael J. Sandel', description: 'An introduction to moral and political questions through real-world examples.' },
  ],
  'Philosophy|Logic & Critical Thinking': [
    { title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey', description: 'A practical framework for personal and professional effectiveness.' },
    { title: 'Atomic Habits', author: 'James Clear', description: 'A guide to building effective habits and changing behavior.' },
  ],
  'English Literature|Novels': [
    { title: 'Leaders Eat Last', author: 'Simon Sinek', description: 'A book about leadership, trust, and how teams work together.' },
  ],
};

const archiveSearch = (title) => `https://archive.org/search?query=${encodeURIComponent(title)}`;

export const DigitalLibrary = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const books = useMemo(() => {
    if (!selectedCategory || !selectedFolder) return [];
    return (availableBooks[`${selectedCategory}|${selectedFolder}`] || []).filter((book) =>
      `${book.title} ${book.author}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [selectedCategory, selectedFolder, search]);

  const searchResults = useMemo(() => Object.entries(availableBooks).flatMap(([location, titles]) =>
    titles.filter((book) => `${book.title} ${book.author}`.toLowerCase().includes(search.toLowerCase()))
      .map((book) => ({ ...book, location: location.replace('|', ' · ') }))
  ), [search]);

  const resetLibrary = () => {
    setSelectedCategory(null);
    setSelectedFolder(null);
    setSearch('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <section className="bg-blue-950 py-16 text-center text-white md:py-20">
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="container mx-auto px-4">
          <div className="mb-5 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 shadow-lg shadow-yellow-400/25"><BookMarked className="h-8 w-8 text-blue-950" /></div>
          </div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">Read · Learn · Reflect</p>
          <h1 lang="ur" dir="rtl" className="mb-2 font-serif text-5xl font-extrabold tracking-tight text-yellow-300 md:text-7xl">نگارستان</h1>
          <p className="mb-4 text-xl font-bold tracking-wide text-white md:text-2xl">Hope Digital Library</p>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-blue-200">Explore literature, Islamic knowledge, and philosophy by subject. Open a collection to browse its subfolders and available books.</p>
          <button type="button" onClick={() => { setShowSearch(true); window.setTimeout(() => document.getElementById('library-quick-search')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0); }} className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-blue-950 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><Search size={18} /> Search a Book</button>
        </motion.div>
      </section>

      <main className="container mx-auto w-full max-w-7xl flex-1 px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500" aria-label="Library navigation">
          <button onClick={resetLibrary} className="font-semibold text-blue-900 hover:text-yellow-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">Library Home</button>
          {selectedCategory && <><ChevronRight size={16} /><button onClick={() => { setSelectedFolder(null); setSearch(''); }} className="font-semibold text-blue-900 hover:text-yellow-700">{selectedCategory}</button></>}
          {selectedFolder && <><ChevronRight size={16} /><span className="font-semibold text-gray-700">{selectedFolder}</span></>}
        </div>

        {showSearch && (
          <div id="library-quick-search" className="mb-10 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm md:p-6">
            <label className="mb-3 block text-lg font-bold text-blue-950" htmlFor="quick-book-search">Search the library</label>
            <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} /><input id="quick-book-search" autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Enter a book title or author" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-blue-950 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200" /></div>
            {search.trim() && <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{searchResults.length ? searchResults.map((book) => <article key={`${book.location}-${book.title}`} className="rounded-xl bg-gray-50 p-4"><h3 className="font-bold text-blue-950">{book.title}</h3><p className="mt-1 text-sm text-gray-600">{book.author} · {book.location}</p>{book.file ? <a href={book.file} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-bold text-blue-800 hover:text-yellow-700">Read / download <ExternalLink size={14} /></a> : <a href={archiveSearch(book.title)} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-bold text-blue-800 hover:text-yellow-700">Find reading copy <ExternalLink size={14} /></a>}</article>) : <p className="text-gray-600">No catalog matches yet. Try browsing a subject folder.</p>}</div>}
          </div>
        )}

        {!selectedCategory && (
          <>
            <div className="mb-8 max-w-2xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-yellow-700">Browse collections</p>
              <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">Choose a subject</h2>
              <p className="mt-3 text-gray-600">Start with a collection, then choose a subfolder to see books and reading options.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {librarySections.map((section, index) => (
                <motion.button key={section.name} onClick={() => setSelectedCategory(section.name)} whileHover={{ y: -4 }} className="group rounded-3xl border border-gray-200 bg-white p-6 text-left shadow-sm transition hover:border-yellow-400 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-800">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-800 transition group-hover:bg-yellow-400"><FolderOpen size={23} /></span>
                  <h3 className="text-xl font-extrabold text-blue-950">{section.name}</h3>
                  <p className="mt-2 text-sm text-gray-500">{section.folders.length} subfolders</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-blue-800">Open collection <ChevronRight size={17} /></span>
                  <span className="sr-only">Collection {index + 1} of {librarySections.length}</span>
                </motion.button>
              ))}
            </div>
          </>
        )}

        {selectedCategory && !selectedFolder && (
          <section>
            <button onClick={resetLibrary} className="mb-5 inline-flex items-center gap-2 rounded-lg py-2 font-semibold text-blue-800 hover:text-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"><ArrowLeft size={18} /> All collections</button>
            <div className="mb-7">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-yellow-700">Collection</p>
              <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">{selectedCategory}</h2>
              <p className="mt-3 text-gray-600">Choose a subfolder to browse its available books.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {librarySections.find((section) => section.name === selectedCategory)?.folders.map((folder) => (
                <button key={folder} onClick={() => { setSelectedFolder(folder); setSearch(''); }} className="flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 text-left font-bold text-blue-950 shadow-sm transition hover:border-yellow-400 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-800">
                  <span className="flex items-center gap-3"><FolderOpen className="shrink-0 text-yellow-600" size={21} />{folder}</span><ChevronRight className="shrink-0 text-gray-400" size={19} />
                </button>
              ))}
            </div>
          </section>
        )}

        {selectedCategory && selectedFolder && (
          <section>
            <button onClick={() => { setSelectedFolder(null); setSearch(''); }} className="mb-5 inline-flex items-center gap-2 rounded-lg py-2 font-semibold text-blue-800 hover:text-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"><ArrowLeft size={18} /> {selectedCategory}</button>
            <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="mb-2 text-sm font-bold uppercase tracking-widest text-yellow-700">{selectedCategory}</p><h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">{selectedFolder}</h2><p className="mt-2 text-gray-600">Browse this folder’s catalog and reading options.</p></div>
              <label className="relative block w-full sm:max-w-sm"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} /><span className="sr-only">Search books in {selectedFolder}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search books or authors" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-blue-950 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200" /></label>
            </div>
            {books.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {books.map((book) => (
                  <article key={book.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-yellow-400 hover:shadow-lg">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800"><BookOpen size={21} /></span>
                    <h3 className="text-lg font-bold leading-snug text-blue-950">{book.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-yellow-700">{book.author}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{book.description}</p>
                    {book.file ? <a href={book.file} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-800 hover:text-yellow-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">Read / download book <ExternalLink size={16} /></a> : <a href={archiveSearch(book.title)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-800 hover:text-yellow-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">Find reading copy <ExternalLink size={16} /></a>}
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-blue-200 bg-white px-6 py-12 text-center">
                <BookOpen className="mx-auto mb-4 text-blue-300" size={38} />
                <h3 className="text-xl font-bold text-blue-950">{search ? 'No matching books in this folder' : 'Books are being added to this folder'}</h3>
                <p className="mx-auto mt-2 max-w-xl text-gray-600">You can search the Internet Archive catalog for available reading copies, or suggest a title for the Hope Digital Library.</p>
                {!search && <a href={archiveSearch(`${selectedCategory} ${selectedFolder}`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-950 px-5 py-3 font-bold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400">Browse available books <ExternalLink size={17} /></a>}
              </div>
            )}
          </section>
        )}
      </main>

      <section className="bg-blue-950 px-4 py-14 text-center text-white">
        <h2 className="text-3xl font-extrabold">Suggest a Book</h2>
        <p className="mx-auto mb-6 mt-3 max-w-xl text-blue-200">Recommend a title for Hope Digital Library and help grow our reading collection.</p>
        <a href="mailto:hopesociety92@gmail.com?subject=Book%20Suggestion%20for%20Hope%20Digital%20Library" className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-3.5 font-bold text-blue-950 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ExternalLink size={18} /> Suggest via email</a>
        <p className="mt-3 text-sm text-blue-300">Email: <a className="underline decoration-blue-400 underline-offset-2 hover:text-white" href="mailto:hopesociety92@gmail.com">hopesociety92@gmail.com</a> · Clicking the button opens your email app.</p>
      </section>
    </div>
  );
};

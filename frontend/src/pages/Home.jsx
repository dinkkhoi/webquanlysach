import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      let query = `/books?page=${page}&limit=8`;
      if (search) query += `&search=${search}`;
      if (category) query += `&category=${category}`;

      const res = await api.get(query);
      setBooks(res.data.data);
      setTotalPages(Math.ceil(res.data.total / 8));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [page, search, category]);

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row gap-4 bg-white p-4 rounded shadow">
        <input
          type="text"
          placeholder="Khám phá qua tên sách hoặc tác giả..."
          className="flex-1 p-2 border border-gray-300 rounded"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <select
          className="p-2 border border-gray-300 rounded bg-white"
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
        >
          <option value="">Tất cả Thể loại</option>
          <option value="Fiction">Hư cấu (Fiction)</option>
          <option value="Non-Fiction">Phi hư cấu (Non-Fiction)</option>
          <option value="Science">Khoa học (Science)</option>
          <option value="Technology">Công nghệ (Technology)</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-10 text-xl font-bold">Đang tải dữ liệu...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map(book => (
              <div key={book._id} className="bg-white rounded shadow hover:shadow-lg transition flex flex-col">
                <div className="h-48 bg-gray-200 rounded-t flex items-center justify-center text-gray-500 overflow-hidden">
                  {book.imageUrl && book.imageUrl !== 'no-photo.jpg' ? (
                    <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
                  ) : (
                    <span>Không có ảnh</span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-1 truncate" title={book.title}>{book.title}</h3>
                  <p className="text-gray-600 mb-2">{book.author}</p>
                  <p className="font-bold text-indigo-600 mt-auto">${book.price}</p>
                  <Link to={`/books/${book._id}`} className="mt-4 block text-center bg-indigo-50 text-indigo-700 font-medium py-2 rounded hover:bg-indigo-100">
                    Xem Chi Tiết
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          {books.length === 0 && (
            <div className="text-center py-10 text-gray-600 bg-white rounded shadow">
              Không tìm thấy cuốn sách nào phù hợp với tìm kiếm của bạn.
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              <button 
                disabled={page === 1} 
                onClick={() => setPage(page - 1)}
                className="px-4 py-2 bg-white rounded shadow disabled:opacity-50"
              >
                Trang Trước
              </button>
              <span className="px-4 py-2 bg-indigo-600 text-white rounded shadow">
                Trang {page} / {totalPages}
              </span>
              <button 
                disabled={page === totalPages} 
                onClick={() => setPage(page + 1)}
                className="px-4 py-2 bg-white rounded shadow disabled:opacity-50"
              >
                Trang Sau
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

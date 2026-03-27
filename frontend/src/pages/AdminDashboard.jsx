import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);

  // ===== Thêm sách mới =====
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  // ===== Trạng thái Modal Sửa Sách =====
  const [editModal, setEditModal] = useState(false);
  const [editBook, setEditBook] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchBooks();
  }, [user, navigate]);

  const fetchBooks = async () => {
    try {
      const res = await api.get('/books');
      setBooks(res.data.data);
    } catch (err) {
      console.error('Lỗi khi lấy sách', err);
    }
  };

  // --- Upload ảnh ---
  const uploadFileHandler = async (e, isEdit = false) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const fullUrl = `http://localhost:5000${data}`;
      if (isEdit) {
        setEditBook(prev => ({ ...prev, imageUrl: fullUrl }));
      } else {
        setImageUrl(fullUrl);
      }
    } catch (error) {
      alert('Upload ảnh thất bại!');
    } finally {
      setUploading(false);
    }
  };

  // --- Thêm sách ---
  const handleCreateBook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/books', {
        title, author, category, price: Number(price), description,
        imageUrl: imageUrl || 'no-photo.jpg'
      });
      setTitle(''); setAuthor(''); setCategory('');
      setPrice(''); setDescription(''); setImageUrl('');
      alert('Thêm sách thành công!');
      fetchBooks();
    } catch (err) {
      alert(err.response?.data?.error || 'Thêm sách thất bại');
    }
  };

  // --- Mở modal sửa ---
  const openEditModal = (book) => {
    setEditBook({ ...book });
    setEditModal(true);
  };

  // --- Lưu sửa ---
  const handleUpdateBook = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/books/${editBook._id}`, {
        title: editBook.title,
        author: editBook.author,
        category: editBook.category,
        price: Number(editBook.price),
        description: editBook.description,
        imageUrl: editBook.imageUrl,
      });
      setEditModal(false);
      setEditBook(null);
      fetchBooks();
      alert('Cập nhật sách thành công!');
    } catch (err) {
      alert(err.response?.data?.error || 'Cập nhật thất bại');
    }
  };

  // --- Xóa sách ---
  const handleDeleteBook = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa cuốn sách này?')) {
      try {
        await api.delete(`/books/${id}`);
        fetchBooks();
      } catch (err) {
        alert(err.response?.data?.error || 'Xóa thất bại');
      }
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Bảng Quản Trị</h2>

      {/* ===== Form thêm sách ===== */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h3 className="text-xl font-bold mb-4">Thêm Sách Mới</h3>
        <form onSubmit={handleCreateBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Tên sách</label>
            <input required type="text" className="w-full p-2 border rounded" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Tác giả</label>
            <input required type="text" className="w-full p-2 border rounded" value={author} onChange={e => setAuthor(e.target.value)} />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Thể loại</label>
            <input required type="text" className="w-full p-2 border rounded" value={category} onChange={e => setCategory(e.target.value)} />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Giá ($)</label>
            <input required type="number" step="0.01" className="w-full p-2 border rounded" value={price} onChange={e => setPrice(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 text-sm font-bold mb-2">Ảnh bìa (Tải lên)</label>
            <input type="file" className="w-full p-2 border rounded mb-2" onChange={e => uploadFileHandler(e, false)} />
            {uploading && <p className="text-sm text-blue-500">Đang tải ảnh lên...</p>}
            {imageUrl && !uploading && (
              <div className="flex items-center gap-2 mt-1">
                <img src={imageUrl} alt="preview" className="h-20 object-cover rounded" />
                <p className="text-sm text-green-600">✓ Đã tải ảnh thành công</p>
              </div>
            )}
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 text-sm font-bold mb-2">Mô tả</label>
            <textarea required rows="3" className="w-full p-2 border rounded" value={description} onChange={e => setDescription(e.target.value)}></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" disabled={uploading} className="bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 disabled:opacity-50">
              Thêm Sách
            </button>
          </div>
        </form>
      </div>

      {/* ===== Danh sách sách ===== */}
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-xl font-bold mb-4">Quản lý Sách ({books.length})</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-3">Tên sách</th>
                <th className="p-3">Tác giả</th>
                <th className="p-3">Thể loại</th>
                <th className="p-3">Giá</th>
                <th className="p-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book._id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">
                    <div className="flex items-center gap-3">
                      {book.imageUrl && book.imageUrl !== 'no-photo.jpg' && (
                        <img src={book.imageUrl} alt="cover" className="w-10 h-14 object-cover rounded" />
                      )}
                      <span>{book.title}</span>
                    </div>
                  </td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">
                    <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">{book.category}</span>
                  </td>
                  <td className="p-3">${book.price}</td>
                  <td className="p-3 text-right space-x-4">
                    <button
                      onClick={() => openEditModal(book)}
                      className="text-blue-600 hover:text-blue-900 font-medium cursor-pointer"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeleteBook(book._id)}
                      className="text-red-600 hover:text-red-900 font-medium cursor-pointer"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== Modal Sửa Sách ===== */}
      {editModal && editBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 p-6 max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Sửa Thông Tin Sách</h3>
              <button
                onClick={() => { setEditModal(false); setEditBook(null); }}
                className="text-gray-500 hover:text-gray-800 text-2xl font-bold leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleUpdateBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Tên sách</label>
                <input
                  required type="text" className="w-full p-2 border rounded"
                  value={editBook.title}
                  onChange={e => setEditBook({ ...editBook, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Tác giả</label>
                <input
                  required type="text" className="w-full p-2 border rounded"
                  value={editBook.author}
                  onChange={e => setEditBook({ ...editBook, author: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Thể loại</label>
                <input
                  required type="text" className="w-full p-2 border rounded"
                  value={editBook.category}
                  onChange={e => setEditBook({ ...editBook, category: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Giá ($)</label>
                <input
                  required type="number" step="0.01" className="w-full p-2 border rounded"
                  value={editBook.price}
                  onChange={e => setEditBook({ ...editBook, price: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-bold mb-2">Ảnh bìa</label>
                <div className="flex items-center gap-4 mb-2">
                  {editBook.imageUrl && editBook.imageUrl !== 'no-photo.jpg' && (
                    <img src={editBook.imageUrl} alt="preview" className="h-24 object-cover rounded border" />
                  )}
                </div>
                <input type="file" className="w-full p-2 border rounded" onChange={e => uploadFileHandler(e, true)} />
                {uploading && <p className="text-sm text-blue-500 mt-1">Đang tải ảnh lên...</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-bold mb-2">Mô tả</label>
                <textarea
                  required rows="4" className="w-full p-2 border rounded"
                  value={editBook.description}
                  onChange={e => setEditBook({ ...editBook, description: e.target.value })}
                ></textarea>
              </div>
              <div className="md:col-span-2 flex gap-3">
                <button
                  type="submit" disabled={uploading}
                  className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                  Lưu thay đổi
                </button>
                <button
                  type="button"
                  onClick={() => { setEditModal(false); setEditBook(null); }}
                  className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded hover:bg-gray-300"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

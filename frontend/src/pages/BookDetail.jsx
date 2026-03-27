import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await api.post(`/books/${id}/reviews`, { rating, comment });
      // Refresh book
      const res = await api.get(`/books/${id}`);
      setBook(res.data.data);
      setComment('');
      setReviewError('');
    } catch (err) {
      setReviewError(err.response?.data?.error || 'Gửi đánh giá thất bại');
    }
  };

  if (loading) return <div className="text-center py-10 font-bold text-xl">Đang tải...</div>;
  if (!book) return <div className="text-center py-10 text-red-500 font-bold">Không tìm thấy sách!</div>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3">
          <div className="h-80 bg-gray-200 rounded flex items-center justify-center overflow-hidden">
             {book.imageUrl && book.imageUrl !== 'no-photo.jpg' ? (
                <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-500">Không có ảnh</span>
              )}
          </div>
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="text-3xl font-bold mb-2">{book.title}</h2>
          <p className="text-gray-600 text-lg mb-4">Tác giả: {book.author}</p>
          <div className="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
            {book.category}
          </div>
          <p className="text-2xl font-bold text-indigo-600 mb-6">${book.price}</p>
          <div className="prose max-w-none text-gray-700 mb-6">
            <h3 className="text-xl font-bold mb-2">Mô tả</h3>
            <p>{book.description}</p>
          </div>
        </div>
      </div>

      <hr className="my-8" />

      {/* Reviews Section */}
      <div>
        <h3 className="text-2xl font-bold mb-6">Đánh Giá ({book.reviews.length})</h3>
        
        {/* Review Form */}
        <div className="bg-gray-50 p-4 rounded mb-6 border">
          <h4 className="font-bold mb-4">Viết Đánh Giá</h4>
          {reviewError && <div className="text-red-600 bg-red-100 p-2 rounded mb-4">{reviewError}</div>}
          <form onSubmit={handleReviewSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Điểm đánh giá</label>
              <select className="p-2 border rounded" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                <option value={5}>5 - Tuyệt vời</option>
                <option value={4}>4 - Rất tốt</option>
                <option value={3}>3 - Tốt</option>
                <option value={2}>2 - Tạm được</option>
                <option value={1}>1 - Tệ</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Bình luận</label>
              <textarea 
                required 
                rows="3" 
                className="w-full p-2 border rounded" 
                value={comment} 
                onChange={e => setComment(e.target.value)}
                placeholder="Chia sẻ cảm nghĩ của bạn..."
              ></textarea>
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-bold">
              Gửi Đánh Giá
            </button>
          </form>
        </div>

        {/* Review List */}
        <div className="space-y-4">
          {book.reviews.map(review => (
            <div key={review._id} className="border-b pb-4">
              <div className="flex items-center mb-1">
                <span className="font-bold mr-2 text-indigo-600">{review.rating} / 5</span>
                <span className="text-gray-500 text-sm">{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-800">{review.comment}</p>
            </div>
          ))}
          {book.reviews.length === 0 && <p className="text-gray-500 italic">Chưa có đánh giá nào. Hãy là người đầu tiên!</p>}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;

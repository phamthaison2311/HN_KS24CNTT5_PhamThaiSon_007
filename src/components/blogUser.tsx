import React, { useState, useRef, useEffect } from "react";
import Button from "react-bootstrap/Button";

type Blog = {
  id: number;
  title: string;
  content: string;
  liked: boolean;
};

export default function BlogUser() {
  const [blogs, setBlogs] = useState<Blog[]>([
    { id: 1, title: "Tiêu đề 1", content: "Nội dung 1", liked: false },
    { id: 2, title: "Tiêu đề 2", content: "Nội dung 2", liked: false }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'liked'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showModal && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showModal]);

  const filteredBlogs = filter === 'liked'
    ? blogs.filter(b => b.liked)
    : blogs;
  const handleAddBlog = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    setBlogs(prev => [
      ...prev,
      {
        id: Date.now(),
        title: newTitle,
        content: newContent,
        liked: false
      }
    ]);
    setShowModal(false);
    setNewTitle('');
    setNewContent('');
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setNewTitle('');
    setNewContent('');
  };

  const handleLike = (id: number) => {
    setBlogs(prev =>
      prev.map(b =>
        b.id === id ? { ...b, liked: !b.liked } : b
      )
    );
  };

  const handleDelete = (id: number) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
  };

  const totalBlogs = blogs.length;
  const totalLikes = blogs.filter(b => b.liked).length;

  return (
    <div className="flex-col p-7">
      <div className="flex pl-8 gap-4">
        <p className="w-[100px] h-[100px] p-4 outline outline-offset-2 ... rounded-3">
          <span>{totalBlogs}</span>
          <br />
          <span>Bài viết</span>
        </p>
        <p className="w-[100px] h-[100px] p-4 outline outline-offset-2 ... rounded-3">
          <span>{totalLikes}</span>
          <br />
          <span>Lượt thích</span>
        </p>
      </div>
      <div className="flex-col p-4 outline outline-offset-2 ... w-[300px] h-[150px] content-center">
        <div className="flex justify-content-center items-center">
          <p className="p-2">Lọc theo:</p>
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as 'all' | 'liked')}
            style={{ marginRight: 12 }}
          >
            <option value="all">Tất cả</option>
            <option value="liked">Yêu thích</option>
          </select>
        </div>
        <div className="pl-9">
          <Button
            variant="success"
            onClick={() => setShowModal(true)}
          >
            Thêm bài viết mới
          </Button>
        </div>
      </div>
      <br />
      <div>
        {filteredBlogs.length === 0 && <p>Không có bài viết nào.</p>}
        {filteredBlogs.map(blog => (
          <div
            key={blog.id}
            className="p-4 mb-3 outline outline-offset-2 ... rounded"
            style={{ position: 'relative', background: '#f9f9f9' }}
          >
            <h4>{blog.title}</h4>
            <p>{blog.content}</p>
            <Button
              variant={blog.liked ? "danger" : "outline-danger"}
              size="sm"
              onClick={() => handleLike(blog.id)}
              style={{ marginRight: 8 }}
            >
              {blog.liked ? "Không thích" : "Thích"}
            </Button>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => handleDelete(blog.id)}
            >
              Xoá
            </Button>
          </div>
        ))}
      </div>
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0, left: 0, width: '100vw', height: '100vh',
            background: 'rgba(0,0,0,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={handleCloseModal}
        >
          <div
            style={{
              background: '#fff',
              padding: 24,
              borderRadius: 8,
              minWidth: 350,
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              position: 'relative'
            }}
            onClick={e => e.stopPropagation()}
          >
            <h3>Thêm bài viết mới</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Tiêu đề"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              style={{ width: '100%', marginBottom: 12 }}
            />
            <textarea
              placeholder="Nội dung"
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              style={{ width: '100%', marginBottom: 12, minHeight: 60 }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                variant="success"
                onClick={handleAddBlog}
                disabled={!newTitle.trim() || !newContent.trim()}
              >
                Thêm
              </Button>
              <Button variant="secondary" onClick={handleCloseModal}>
                Huỷ
              </Button>
            </div>
            <Button
              variant="outline-dark"
              style={{ position: 'absolute', top: 8, right: 8 }}
              onClick={handleCloseModal}
            >
              &times;
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
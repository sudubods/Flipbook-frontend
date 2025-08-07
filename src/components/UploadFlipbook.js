import React, { useState } from 'react';
import axios from 'axios';

const UploadFlipbook = ({ onUpload }) => {
  const [title, setTitle] = useState('');
  const [count, setCount] = useState(0);
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || files.length === 0) return alert('Fill all fields');

    const formData = new FormData();
    formData.append('title', title);
    files.forEach(file => formData.append('pages', file));

    await axios.post('http://localhost:5000/api/flipbooks', formData);
    setTitle('');
    setCount(0);
    setFiles([]);
    onUpload();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-block">
        <label>Flipbook Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div className="input-block">
        <label>Upload Pages</label>
        <input type="file" multiple accept="image/*" onChange={handleFileChange} required />
      </div>
      <button type="submit">Create Flipbook</button>
    </form>
  );
};

export default UploadFlipbook;

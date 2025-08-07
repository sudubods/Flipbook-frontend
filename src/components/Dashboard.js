import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UploadFlipbook from './UploadFlipbook';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [flipbooks, setFlipbooks] = useState([]);

  const fetchFlipbooks = async () => {
    const res = await axios.get('http://localhost:5000/api/flipbooks');
    setFlipbooks(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/flipbooks/${id}`);
    fetchFlipbooks();
  };

  useEffect(() => {
    fetchFlipbooks();
  }, []);

  return (
    <div className="container">
      <h1>📘 Flipbook Dashboard</h1>
      <UploadFlipbook onUpload={fetchFlipbooks} />
      <h2>Your Flipbooks</h2>
      {flipbooks.map(book => (
        <div key={book._id}>
          <strong>{book.title}</strong>
          <div>
            <Link to={`/view/${book._id}`}>
              <button>View</button>
            </Link>
            <button onClick={() => handleDelete(book._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

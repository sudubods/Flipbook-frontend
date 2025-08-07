import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ViewFlipbook from '../components/ViewFlipbook';

const FlipbookPage = () => {
  const { id } = useParams();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFlipbook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/flipbooks/${id}`);
        setPages(res.data.pages || []);
        console.log('📄 Flipbook pages:', res.data.pages);
      } catch (err) {
        console.error('❌ Failed to load flipbook:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFlipbook();
  }, [id]);

  if (loading) return <p>Loading flipbook...</p>;
  if (!pages.length) return <p>❌ No pages found in this flipbook.</p>;

  return (
    <div className="container">
      <h1>📖 Flipbook Viewer</h1>
      <ViewFlipbook pages={pages} />
    </div>
  );
};

export default FlipbookPage;

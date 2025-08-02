import { useState, useEffect } from 'react';
import axios from 'axios';





// Fetching Blogs
const useCustom = (url, initialPage = 1, initialRowsPerPage = 12) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(url);
      console.warn('API RESPONSE', response.data);
      setData(response.data.reverse());
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [url]);

  const paginatedData = data.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  return {
    data: paginatedData,
    loading,
    page,
    rowsPerPage,
    handleChangePage,
    setRowsPerPage,
    totalPages
  };
};

export default useCustom;

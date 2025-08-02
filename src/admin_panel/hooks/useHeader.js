import axios from 'axios';
import * as React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';

const useHeader = () => {

  const [open, setOpen] = React.useState(false);
  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const { categories, loading, error } = useCategories();
  const { deleteCategory} = useDeleteCategory();

  return {
    open,
    handleDrawerOpen,
    handleDrawerClose,
    categories,
    loading,
    error,
    deleteCategory  
  };
}


// Fetch Catgories
const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://client.hireclassestakers.com/backend/fetchCategory.php');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        } else {
          setError('Failed to fetch categories');
        }
      } catch (error) {
        setError('Error fetching categories: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};


//Delete Function
const useDeleteCategory = (apiEndpoint) => {
  // console.log("API Endpoint:", apiEndpoint);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteCategory = async (id) => {
    setLoading(true);
    setError(null);

    try {
      await axios.delete(`${apiEndpoint}?id=${id}`);
      console.log(`Deleting category with ID: ${id}`);
      // You might want to return some data or handle success in some way
    } catch (error) {
      console.error("Error deleting category:", error);
      setError(error);
      throw error; // Rethrow the error to propagate it to the caller
    } finally {
      setLoading(false);
    }
  };

  return { deleteCategory, loading, error };
};


export default useHeader
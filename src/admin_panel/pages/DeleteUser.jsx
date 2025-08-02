import React from 'react'

const DeleteUser = () => {

    const handleDelete = async (id, event) => {
        event.stopPropagation();
        if (window.confirm("Are you sure?")) {
          try {
            await axios.delete(``);
            console.log(`Deleting user with ID: ${id}`);
            fetchData();
            window.location.replace("../all-user");
          } catch (error) {
            console.error("Error deleting user:", error);
          }
        }
      };
      handleDelete()
  return (
    <div>DeleteUser</div>
  )
}

export default DeleteUser
import React, { useEffect, useState } from 'react';
import axios from '../../../utils/axiosInstance';
import styles from '../Dashboard/Vehicles.module.css';
import { FaEdit, FaTrash, FaEye, FaPlus } from 'react-icons/fa';
import CarModal from './CarModal';

const Vehicles = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCar, setCurrentCar] = useState(null);
  const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/cars");
      setCars(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching cars", err);
      setError("Failed to load vehicles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (carId) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await axios.delete(`/admin/cars/${carId}`);
        setCars(cars.filter(car => car.id !== carId));
      } catch (err) {
        console.error("Error deleting car", err);
        alert('Failed to delete car');
      }
    }
  };

  const openCreateModal = () => {
    setCurrentCar(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const openEditModal = (car) => {
    setCurrentCar(car);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const openViewModal = (car) => {
    setCurrentCar(car);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleSubmit = async (carData) => {
    try {
      if (modalMode === 'create') {
        await axios.post('/admin/cars/add', carData);
      } else {
        await axios.put(`/admin/cars/${currentCar.id}`, carData);
      }
      fetchCars();
      setIsModalOpen(false);
    } catch (err) {
      console.error(`Error ${modalMode === 'create' ? 'creating' : 'updating'} car`, err);
      alert(`Failed to ${modalMode === 'create' ? 'create' : 'update'} car`);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Manage Vehicles</h2>
        <button onClick={openCreateModal} className={styles.addButton}>
          <FaPlus /> Add New Car
        </button>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading vehicles...</div>
      ) : error ? (
        <div className={styles.error}>{error}</div>
      ) : cars.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No cars found.</p>
          <button onClick={openCreateModal} className={styles.addButton}>
            <FaPlus /> Add Your First Car
          </button>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Image</th>
                <th>Make</th>
                <th>Model</th>
                <th>Year</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id}>
                  <td>
                    <img 
                      src={car.imageUrl || '/fallback.jpg'} 
                      alt={`${car.make} ${car.model}`} 
                      className={styles.carImage} 
                    />
                  </td>
                  <td>{car.make}</td>
                  <td>{car.model}</td>
                  <td>{car.year}</td>
                  <td>₹{car.price.toLocaleString()}</td>
                  <td>
                    <span className={`${styles.status} ${car.status === 'available' ? styles.available : styles.unavailable}`}>
                      {car.status}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <button 
                      onClick={() => openViewModal(car)}
                      className={styles.viewBtn}
                      title="View"
                    >
                      <FaEye />
                    </button>
                    <button 
                      onClick={() => openEditModal(car)}
                      className={styles.editBtn}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button 
                      onClick={() => handleDelete(car.id)}
                      className={styles.deleteBtn}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CarModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        car={currentCar}
        mode={modalMode}
      />
    </div>
  );
};

export default Vehicles;
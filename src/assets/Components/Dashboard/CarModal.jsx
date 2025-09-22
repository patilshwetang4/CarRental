import React, { useState, useEffect } from 'react';
import styles from '../Dashboard/Vehicles.module.css';

const CarModal = ({ isOpen, onClose, onSubmit, car, mode }) => {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    status: 'available',
    imageUrl: '',
    cartype: '',
    totalpassengers: '',
    totalluggage: '',
    geartype: 'automatic',
    cardoors: '4',
    pricePerHour: '',
    features: [],
    notIncluded: [],
    terms: []
  });

  useEffect(() => {
    if (car) {
      setFormData({
        make: car.make || '',
        model: car.model || '',
        year: car.year || '',
        price: car.price || '',
        status: car.status || 'available',
        imageUrl: car.imageUrl || '',
        cartype: car.cartype || '',
        totalpassengers: car.totalpassengers || '',
        totalluggage: car.totalluggage || '',
        geartype: car.geartype || 'automatic',
        cardoors: car.cardoors || '4',
        pricePerHour: car.pricePerHour || '',
        features: car.features || [],
        notIncluded: car.notIncluded || [],
        terms: car.terms || []
      });
    } else {
      setFormData({
        make: '',
        model: '',
        year: '',
        price: '',
        status: 'available',
        imageUrl: '',
        cartype: '',
        totalpassengers: '',
        totalluggage: '',
        geartype: 'automatic',
        cardoors: '4',
        pricePerHour: '',
        features: [],
        notIncluded: [],
        terms: []
      });
    }
  }, [car]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (e, field) => {
    const { value } = e.target;
    setFormData(prev => ({
      ...prev,
      [field]: value.split(',').map(item => item.trim())
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h3>{mode === 'create' ? 'Add New Car' : mode === 'edit' ? 'Edit Car' : 'Car Details'}</h3>
          <button onClick={onClose} className={styles.closeButton}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.modalForm}>
          <div className={styles.formRow}>
            <label>Make</label>
            <input
              type="text"
              name="make"
              value={formData.make}
              onChange={handleChange}
              required
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Model</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Year</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              required
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Price (per day)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Price (per hour)</label>
            <input
              type="number"
              name="pricePerHour"
              value={formData.pricePerHour}
              onChange={handleChange}
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={mode === 'view'}
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <div className={styles.formRow}>
            <label>Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Car Type</label>
            <input
              type="text"
              name="cartype"
              value={formData.cartype}
              onChange={handleChange}
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Passengers</label>
            <input
              type="text"
              name="totalpassengers"
              value={formData.totalpassengers}
              onChange={handleChange}
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Luggage</label>
            <input
              type="text"
              name="totalluggage"
              value={formData.totalluggage}
              onChange={handleChange}
              disabled={mode === 'view'}
            />
          </div>

          <div className={styles.formRow}>
            <label>Gear Type</label>
            <select
              name="geartype"
              value={formData.geartype}
              onChange={handleChange}
              disabled={mode === 'view'}
            >
              <option value="automatic">Automatic</option>
              <option value="manual">Manual</option>
            </select>
          </div>

          <div className={styles.formRow}>
            <label>Doors</label>
            <select
              name="cardoors"
              value={formData.cardoors}
              onChange={handleChange}
              disabled={mode === 'view'}
            >
              <option value="2">2</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>

          <div className={styles.formRow}>
            <label>Features (comma separated)</label>
            <input
              type="text"
              value={formData.features.join(', ')}
              onChange={(e) => handleArrayChange(e, 'features')}
              disabled={mode === 'view'}
            />
          </div>

          {mode !== 'view' && (
            <div className={styles.formActions}>
              <button type="submit" className={styles.submitButton}>
                {mode === 'create' ? 'Add Car' : 'Save Changes'}
              </button>
              <button type="button" onClick={onClose} className={styles.cancelButton}>
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CarModal;
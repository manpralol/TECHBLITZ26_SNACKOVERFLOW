import { BASE_URL } from '../config/api';

export const appointmentService = {
  getAppointments: async (date, doctorId) => {
    // Keeping this for Doctor/Receptionist so we don't break them per instructions
    console.log(`Fetching ${BASE_URL}/appointments?date=${date}&doctorId=${doctorId}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, patientName: 'Priya Sharma', time: '9:00 AM', type: 'Fever — Acute', status: 'Urgent', urgency: 'Acute' },
          { id: 2, patientName: 'Rohan Gupta', time: '9:15 AM', type: 'Chest pain', status: 'Urgent', urgency: 'Urgent' },
          { id: 3, patientName: 'Meera Nair', time: '10:00 AM', type: 'Post-surgery', status: 'Confirmed', urgency: 'Medium' },
          { id: 4, patientName: 'Aditya Rao', time: '11:00 AM', type: 'Routine', status: 'Confirmed', urgency: 'Routine' },
          { id: 5, patientName: 'Private', time: '12:00 PM', type: 'Sensitive', status: 'Private', urgency: 'Private' }
        ]);
      }, 500);
    });
  },

  rescheduleAppointment: async (id, newTime) => {
    console.log(`Patching ${BASE_URL}/appointments/${id}/reschedule`);
    return new Promise((resolve) => setTimeout(() => resolve({ success: true }), 500));
  },
  
  getMyAppointments: async () => {
    const token = localStorage.getItem('qt-token');
    const res = await fetch(`${BASE_URL}/patients/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  getDoctors: async () => {
    const token = localStorage.getItem('qt-token');
    const res = await fetch(`${BASE_URL}/doctors`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  bookAppointment: async (payload) => {
    const token = localStorage.getItem('qt-token');
    const res = await fetch(`${BASE_URL}/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  }
};


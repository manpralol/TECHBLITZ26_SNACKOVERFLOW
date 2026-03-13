const saved = localStorage.getItem('qt-appointments')

export const store = {
  appointments: saved ? JSON.parse(saved) : [
    { id: 1, patientName: 'Priya Sharma', patientId: 3, doctorId: 1, doctorName: 'Dr. Arjun Mehta', date: '2026-03-13', timeSlot: '9:00 AM', symptoms: 'Fever and chills since last night', urgencyScore: 5, urgencyLabel: 'Acute', isPrivate: false, status: 'confirmed' },
    { id: 2, patientName: 'Rohan Gupta', patientId: 4, doctorId: 1, doctorName: 'Dr. Arjun Mehta', date: '2026-03-13', timeSlot: '9:15 AM', symptoms: 'Severe chest pain', urgencyScore: 4, urgencyLabel: 'Urgent', isPrivate: false, status: 'confirmed' },
    { id: 3, patientName: 'Meera Nair', patientId: 5, doctorId: 1, doctorName: 'Dr. Arjun Mehta', date: '2026-03-13', timeSlot: '10:00 AM', symptoms: 'Persistent headache', urgencyScore: 3, urgencyLabel: 'Medium', isPrivate: false, status: 'pending' },
    { id: 4, patientName: 'Aditya Rao', patientId: 6, doctorId: 1, doctorName: 'Dr. Arjun Mehta', date: '2026-03-13', timeSlot: '11:00 AM', symptoms: 'Routine checkup', urgencyScore: 1, urgencyLabel: 'Routine', isPrivate: false, status: 'pending' },
    { id: 5, patientName: 'Priya Sharma', patientId: 3, doctorId: 1, doctorName: 'Dr. Arjun Mehta', date: '2026-03-13', timeSlot: '2:00 PM', symptoms: 'Private Consultation', urgencyScore: 2, urgencyLabel: 'Routine', isPrivate: true, status: 'pending' }
  ],

  notifications: [],
  smartGapActive: true,
  smartGapSlot: '3:00 PM',
  smartGapPatient: 'Ravi Kumar',

  patientHistory: {
    'Priya Sharma': [
      { id: 1, date: '2026-02-10', doctor: 'Dr. Arjun Mehta', diagnosis: 'Viral fever', prescription: 'Paracetamol 500mg, rest 3 days', notes: 'Follow up in 1 week if fever persists' },
      { id: 2, date: '2026-01-15', doctor: 'Dr. Arjun Mehta', diagnosis: 'Seasonal allergies', prescription: 'Cetirizine 10mg once daily', notes: 'Avoid dust and cold air' },
      { id: 3, date: '2025-12-03', doctor: 'Dr. Arjun Mehta', diagnosis: 'Mild hypertension', prescription: 'Amlodipine 5mg', notes: 'Monitor BP weekly, reduce salt intake' }
    ],
    'Rohan Gupta': [
      { id: 1, date: '2026-02-20', doctor: 'Dr. Arjun Mehta', diagnosis: 'Chest pain investigation', prescription: 'ECG ordered, aspirin 75mg', notes: 'Referred to cardiology' },
      { id: 2, date: '2026-01-08', doctor: 'Dr. Arjun Mehta', diagnosis: 'Stress-induced anxiety', prescription: 'Alprazolam 0.25mg', notes: 'Counselling recommended' }
    ],
    'Meera Nair': [
      { id: 1, date: '2026-02-28', doctor: 'Dr. Arjun Mehta', diagnosis: 'Migraine', prescription: 'Sumatriptan 50mg', notes: 'Avoid bright screens' }
    ],
    'Aditya Rao': [
      { id: 1, date: '2026-01-20', doctor: 'Dr. Arjun Mehta', diagnosis: 'Annual checkup', prescription: 'Multivitamins', notes: 'All vitals normal' }
    ]
  },

  save() {
    localStorage.setItem('qt-appointments', JSON.stringify(this.appointments))
  },

  getQueue() {
    return [...this.appointments].sort((a, b) => b.urgencyScore - a.urgencyScore)
  },

  addAppointment(appt) {
    const keywords = appt.symptoms?.toLowerCase() || ''
    let urgencyScore = 1, urgencyLabel = 'Routine'
    if (/fever|chest|bleed|breath|seizure|stroke/.test(keywords)) { urgencyScore = 5; urgencyLabel = 'Acute' }
    else if (/vomit|severe|infection|fracture/.test(keywords)) { urgencyScore = 4; urgencyLabel = 'Urgent' }
    else if (/cough|headache|rash|dizz|back pain/.test(keywords)) { urgencyScore = 3; urgencyLabel = 'Medium' }
    const newAppt = { ...appt, id: Date.now(), urgencyScore, urgencyLabel, status: 'pending', patientName: 'Priya Sharma', patientId: 3, age: appt.age }
    this.appointments.push(newAppt)
    this.save()
    return newAppt
  },

  approveAppointment(id) {
    const a = this.appointments.find(a => a.id === id)
    if (a) { a.status = 'confirmed'; this.save() }
    this.notifications.push({ id: Date.now(), userId: 3, message: `Your appointment at ${a.timeSlot} has been confirmed!`, type: 'confirmation', read: false, timestamp: new Date().toLocaleTimeString() })
  },

  cancelAppointment(id) {
    const a = this.appointments.find(a => a.id === id)
    if (a) { a.status = 'cancelled'; this.save() }
    this.notifications.push({ id: Date.now(), userId: 3, message: `Your appointment at ${a?.timeSlot} was cancelled. We will find you a new slot.`, type: 'cancellation', read: false, timestamp: new Date().toLocaleTimeString() })
  },

  rescheduleAppointment(id, newTimeSlot) {
    const a = this.appointments.find(a => a.id === id)
    if (a) { const old = a.timeSlot; a.timeSlot = newTimeSlot; a.status = 'rescheduled'; this.save()
    this.notifications.push({ id: Date.now(), userId: 3, message: `Your appointment moved from ${old} to ${newTimeSlot}.`, type: 'reschedule', read: false, timestamp: new Date().toLocaleTimeString() }) }
  },

  updateUrgency(id, score, label) {
    const a = this.appointments.find(a => a.id === id)
    if (a) { a.urgencyScore = score; a.urgencyLabel = label; this.save() }
  },

  getPatientHistory(name) {
    return this.patientHistory[name] || []
  },

  getNotificationsForUser(userId) {
    return this.notifications.filter(n => n.userId === userId)
  },

  markNotificationsRead(userId) {
    this.notifications.filter(n => n.userId === userId).forEach(n => n.read = true)
  },

  cancelByPatient(id, reason, requestedNewSlot) {
    const a = this.appointments.find(a => a.id === id)
    if (a) {
      a.status = 'cancellation_requested'
      a.cancelReason = reason
      a.requestedNewSlot = requestedNewSlot
      this.save()
      this.notifications.push({
        id: Date.now(),
        userId: 'receptionist',
        message: `${a.patientName} requested cancellation of ${a.timeSlot} slot. Reason: ${reason}. Requested new slot: ${requestedNewSlot || 'None'}.`,
        type: 'cancellation_request',
        read: false,
        timestamp: new Date().toLocaleTimeString()
      })
    }
  },

  addWalkIn(patientName, symptoms, urgencyScore, urgencyLabel, timeSlot, position, age) {
    const newAppt = {
      id: Date.now(),
      patientName,
      patientId: Date.now(),
      age,
      doctorId: 1,
      doctorName: 'Dr. Arjun Mehta',
      date: new Date().toISOString().split('T')[0],
      timeSlot,
      symptoms,
      urgencyScore,
      urgencyLabel,
      isPrivate: false,
      status: 'confirmed',
      isWalkIn: true,
      isEmergency: false
    }
    this.appointments.splice(position - 1, 0, newAppt)
    this.save()
    return newAppt
  },

  addEmergency(patientName, reason, position) {
    const newAppt = {
      id: Date.now(),
      patientName,
      patientId: Date.now(),
      age: null,
      doctorId: 1,
      doctorName: 'Dr. Arjun Mehta',
      date: new Date().toISOString().split('T')[0],
      timeSlot: 'IMMEDIATE',
      symptoms: reason,
      urgencyScore: 5,
      urgencyLabel: 'Acute',
      isPrivate: false,
      status: 'emergency',
      isWalkIn: true,
      isEmergency: true,
      emergencyReason: reason
    }
    this.appointments.splice(0, 0, newAppt)
    this.save()
    this.notifications.push({
      id: Date.now(),
      userId: 'doctor',
      message: `EMERGENCY: ${patientName} inserted at top of queue. Reason: ${reason}`,
      type: 'emergency',
      read: false,
      timestamp: new Date().toLocaleTimeString()
    })
    this.notifications.push({
      id: Date.now() + 1,
      userId: 'receptionist',
      message: `Emergency slot inserted for ${patientName}. Reason: ${reason}`,
      type: 'emergency',
      read: false,
      timestamp: new Date().toLocaleTimeString()
    })
    return newAppt
  },

  confirmSmartGap() {
    this.smartGapActive = false
    this.save()
  }
}
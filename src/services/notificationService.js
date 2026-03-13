import { BASE_URL } from '../config/api';

export const notificationService = {
  getNotifications: async () => {
    console.log(`Fetching ${BASE_URL}/notifications`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, type: 'acute', title: 'ACUTE case arrived — Priya Sharma', text: 'Fever 103°F, chills. Auto-promoted to 9:00 AM slot.', time: '8:47 AM' },
          { id: 2, type: 'smartgap', title: 'Smart Gap activated', text: 'Cancelled slot at 3:00 PM auto-offered to Ravi Kumar via WhatsApp.', time: '7:30 AM' },
          { id: 3, type: 'reminder', title: '4 reminders dispatched', text: 'WhatsApp confirmations sent to today\'s patients.', time: '7:00 AM' }
        ]);
      }, 500);
    });
  }
};

import { BASE_URL } from '../config/api';

export const patientService = {
  getPatientHistory: async (patientId) => {
    console.log(`Fetching ${BASE_URL}/patients/${patientId}/history`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { date: '12 Mar 2026', title: 'Acute fever · Triage: ACUTE', text: '103°F, chills, body ache. Paracetamol 500mg prescribed. CBC ordered.' },
          { date: '5 Jan 2026', title: 'Follow-up · Post-infection', text: 'Recovery confirmed. CBC normal. No further medication.' },
          { date: '18 Nov 2025', title: 'Upper respiratory infection', text: 'Azithromycin 5-day course prescribed.' },
          { date: '3 Aug 2025', title: 'Annual physical', text: 'All markers normal. BP 118/76. Weight 58kg. Cleared.' }
        ]);
      }, 500);
    });
  }
};

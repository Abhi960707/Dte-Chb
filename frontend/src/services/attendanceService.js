import api from './api';

const attendanceService = {
  /**
   * Fetch timetable for a faculty – stub until timetable model added
   */
  getTimetable: async (facultyCredentialId, academicYear) => {
    console.warn('getTimetable: Not yet implemented in MERN backend');
    return [];
  },
  
  /**
   * Create or update timetable in bulk – stub
   */
  createTimetable: async (timetableData) => {
    console.warn('createTimetable: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * Update a specific timetable slot – stub
   */
  updateTimetableSlot: async (slotId, slotData) => {
    console.warn('updateTimetableSlot: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * Fetch work logs (lecture logs)
   */
  getLogs: async (params) => {
    const response = await api.get('/worklogs', { params });
    return response.data;
  },

  /**
   * Create a single lecture log
   */
  createLog: async (logData) => {
    const response = await api.post('/worklogs', logData);
    return response.data;
  },

  /**
   * Update an existing log
   */
  updateLog: async (logId, logData) => {
    const response = await api.put(`/worklogs/${logId}`, logData);
    return response.data;
  },

  /**
   * Submit a log for verification
   */
  submitLog: async (logId) => {
    const response = await api.post(`/worklogs/${logId}/submit`);
    return response.data;
  },

  /**
   * Verify or reject a log (Principal only)
   */
  verifyLog: async (logId, action, remarks) => {
    const endpoint = action === 'REJECTED' ? 'reject' : 'verify';
    const response = await api.post(`/worklogs/${logId}/${endpoint}`, { reason: remarks });
    return response.data;
  },

  /**
   * Bulk submit logs for verification – stub
   */
  bulkSubmit: async (logIds) => {
    console.warn('bulkSubmit: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * Calendar operations – stubs
   */
  upsertCalendar: async (institutionId, academicYear, entries) => {
    console.warn('upsertCalendar: Not yet implemented in MERN backend');
    return {};
  },

  getCalendar: async (institutionId, academicYear, month) => {
    console.warn('getCalendar: Not yet implemented in MERN backend');
    return [];
  },

  /**
   * Anomalies – stubs
   */
  getAnomalies: async (params) => {
    console.warn('getAnomalies: Not yet implemented in MERN backend');
    return [];
  },

  acknowledgeAnomaly: async (anomalyId, remarks) => {
    console.warn('acknowledgeAnomaly: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * Summary
   */
  getMonthlySummary: async (facultyCredentialId, academicYear, month) => {
    console.warn('getMonthlySummary: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * AI Features – stubs
   */
  aiCheckLog: async (logId) => {
    console.warn('aiCheckLog: Not yet implemented in MERN backend');
    return {};
  },

  getFacultyAISnapshot: async (facultyCredentialId) => {
    console.warn('getFacultyAISnapshot: Not yet implemented in MERN backend');
    return {};
  },

  getFacultyAIAnalysis: async (facultyCredentialId) => {
    console.warn('getFacultyAIAnalysis: Not yet implemented in MERN backend');
    return {};
  },

  getAttendanceAIMonitor: async () => {
    console.warn('getAttendanceAIMonitor: Not yet implemented in MERN backend');
    return {};
  }
};

export default attendanceService;

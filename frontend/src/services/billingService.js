import api from './api';

const billingService = {
  /**
   * Rate Management (Admin)
   */
  createRates: async (rateData) => {
    const response = await api.post('/billing/rates', rateData);
    return response.data;
  },

  getRates: async (institutionId, academicYear, designation = null) => {
    const params = { institution_id: institutionId, academic_year: academicYear };
    if (designation) params.designation = designation;
    const response = await api.get('/billing/rates', { params });
    return response.data;
  },

  updateRate: async (rateId, updateData) => {
    const response = await api.put(`/billing/rates/${rateId}`, updateData);
    return response.data;
  },

  /**
   * Bill Generation
   */
  generateBill: async (generateData) => {
    const response = await api.post('/billing/generate', generateData);
    return response.data;
  },

  generateBulk: async (bulkData) => {
    console.warn('generateBulk: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * Bill Submission & Approval
   */
  submitBill: async (billId) => {
    const response = await api.post(`/billing/${billId}/submit`);
    return response.data;
  },

  approveBill: async (billId, approvalData) => {
    const response = await api.post(`/billing/${billId}/approve`, approvalData);
    return response.data;
  },

  getBillApprovals: async (billId) => {
    // Approval history is embedded in bill detail response
    const response = await api.get(`/billing/${billId}`);
    return response.data.approval_history || [];
  },

  /**
   * Viewing Bills
   */
  listBills: async (filters = {}) => {
    const response = await api.get('/billing', { params: filters });
    return response.data;
  },

  getBillDetail: async (billId) => {
    const response = await api.get(`/billing/${billId}`);
    return response.data;
  },

  getBillSummary: async (institutionId, academicYear, month) => {
    console.warn('getBillSummary: Not yet implemented in MERN backend');
    return {};
  },

  regenerateBill: async (billId) => {
    console.warn('regenerateBill: Not yet implemented in MERN backend');
    return {};
  },

  /**
   * AI Features – stubs
   */
  aiValidateBill: async (billId) => {
    console.warn('aiValidateBill: Not yet implemented in MERN backend');
    return {};
  },

  getAiReadiness: async (billId) => {
    console.warn('getAiReadiness: Not yet implemented in MERN backend');
    return {};
  },

  getAiMonitor: async () => {
    console.warn('getAiMonitor: Not yet implemented in MERN backend');
    return {};
  },

  createAiSnapshot: async (billId) => {
    console.warn('createAiSnapshot: Not yet implemented in MERN backend');
    return {};
  }
};

export default billingService;

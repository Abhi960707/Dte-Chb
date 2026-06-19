import api from './api';

export const getFacultyList = async (institutionId, courseId, academicYear, skip = 0, limit = 100) => {
  const response = await api.get('/faculty', {
    params: { institution_id: institutionId, course_id: courseId, academic_year: academicYear }
  });
  return response.data;
};

export const createFaculty = async (facultyData) => {
  const response = await api.post('/faculty', facultyData);
  return response.data;
};

export const updateFaculty = async (id, facultyData) => {
  const response = await api.put(`/faculty/${id}`, facultyData);
  return response.data;
};

export const deleteFaculty = async (id, reason) => {
  const response = await api.delete(`/faculty/${id}`);
  return response.data;
};

export const suggestVacancy = async (params) => {
  console.warn('suggestVacancy: Not yet implemented in MERN backend');
  return {};
};

export const aiAnalysis = async (params) => {
  console.warn('aiAnalysis: Not yet implemented in MERN backend');
  return {};
};

export const getAssessment = async (institutionId, courseId, academicYear) => {
  console.warn('getAssessment: Not yet implemented in MERN backend');
  return {};
};

export const confirmVacancy = async (institutionId, courseId, academicYear, data) => {
  console.warn('confirmVacancy: Not yet implemented in MERN backend');
  return {};
};

export const acknowledgeAnomaly = async (anomalyId, remarks) => {
  console.warn('acknowledgeAnomaly: Not yet implemented in MERN backend');
  return {};
};

export const vacancyService = {
  getFacultyList,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  suggestVacancy,
  aiAnalysis,
  getAssessment,
  confirmVacancy,
  acknowledgeAnomaly,
};

export default vacancyService;

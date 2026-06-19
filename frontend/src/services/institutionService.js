import api from './api';

export const getInstitutions = async (page = 1, limit = 10) => {
  const response = await api.get(`/institutions?page=${page}&limit=${limit}`);
  return response.data;
};

export const createInstitution = async (institutionData) => {
  const response = await api.post('/institutions', institutionData);
  return response.data;
};

export const updateInstitution = async (id, institutionData) => {
  const response = await api.put(`/institutions/${id}`, institutionData);
  return response.data;
};

export const deleteInstitution = async (id) => {
  const response = await api.delete(`/institutions/${id}`);
  return response.data;
};

export const addCourse = async (institutionId, courseData) => {
  const response = await api.post('/courses', { ...courseData, institution_id: institutionId });
  return response.data;
};

export const getCourses = async (page = 1, limit = 50, institutionId = null) => {
  let url = `/courses?page=${page}&limit=${limit}`;
  if (institutionId) url += `&institution_id=${institutionId}`;
  const response = await api.get(url);
  return response.data;
};

export const getCourseDetails = async (id) => {
  const response = await api.get(`/courses/${id}`);
  return response.data;
};

export const updateCourse = async (id, courseData) => {
  const response = await api.put(`/courses/${id}`, courseData);
  return response.data;
};

export const deleteCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);
  return response.data;
};

// Stub for norms, intake, etc. – these will return empty arrays until implemented
export const createIntake = async (intakeData) => {
  console.warn('createIntake: Not yet implemented in MERN backend');
  return intakeData;
};

export const getIntake = async (intakeId) => {
  console.warn('getIntake: Not yet implemented in MERN backend');
  return null;
};

export const getAllIntakes = async (institutionId, academicYear) => {
  console.warn('getAllIntakes: Not yet implemented in MERN backend');
  return [];
};

export const updateIntake = async (id, intakeData) => {
  console.warn('updateIntake: Not yet implemented in MERN backend');
  return intakeData;
};

export const deleteIntake = async (id) => {
  console.warn('deleteIntake: Not yet implemented in MERN backend');
  return {};
};

export const createNorm = async (normData) => {
  console.warn('createNorm: Not yet implemented in MERN backend');
  return normData;
};

export const seedDTEDefaults = async (seedData) => {
  console.warn('seedDTEDefaults: Not yet implemented in MERN backend');
  return {};
};

export const getNorms = async (academicYear, institutionId = null, courseId = null) => {
  console.warn('getNorms: Not yet implemented in MERN backend');
  return [];
};

export const updateNorm = async (id, normData) => {
  console.warn('updateNorm: Not yet implemented in MERN backend');
  return normData;
};

export const deleteNorm = async (id) => {
  console.warn('deleteNorm: Not yet implemented in MERN backend');
  return {};
};

export const generateRequirements = async (data) => {
  console.warn('generateRequirements: Not yet implemented in MERN backend');
  return {};
};

const validateRequirements = async (data) => {
  console.warn('validateRequirements: Not yet implemented in MERN backend');
  return {};
};

const aiQuery = async (data) => {
  console.warn('aiQuery: Not yet implemented in MERN backend');
  return {};
};

export const institutionService = {
  getInstitutions,
  createInstitution,
  updateInstitution,
  deleteInstitution,
  createIntake,
  getIntake,
  getAllIntakes,
  updateIntake,
  deleteIntake,
  getCourses,
  addCourse,
  getCourseDetails,
  updateCourse,
  deleteCourse,
  createNorm,
  seedDTEDefaults,
  getNorms,
  updateNorm,
  deleteNorm,
  generateRequirements,
  validateRequirements,
  aiQuery,
  getVacancyAssessment: async (params) => {
    console.warn('getVacancyAssessment: Not yet implemented in MERN backend');
    return [];
  }
};

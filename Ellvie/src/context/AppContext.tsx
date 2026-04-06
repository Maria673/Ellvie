import React, { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import { User, Patient, Doctor, Appointment, MedicalRecord, HighRiskFactor, GrowthRecord, Vaccination, MedicalNote, PrescribedTask, initializeLocalStorage, getCurrentUser, setCurrentUser, getPatientById, updatePatient, getAppointmentsByPatientId, getAppointmentsByDoctorId, getMedicalRecordsByPatientId, addAppointment, updateAppointment, deleteAppointment, addMedicalRecord, getPatients, getDoctors, getDoctorById, generateId, authenticateUser, registerUser, addUser, logout as logoutStorage, getPatientVaccinations, addVaccination, updateVaccination, addGrowthRecord, getAdmins, getAppointments, getPrescribedTasksByPatientId, addPrescribedTask, updatePrescribedTask, deletePrescribedTask, toggleTaskCompletion } from '../utils/localStorage';
import { initializeChatbotData } from '../utils/chatbotAPI';
interface AppContextType {
  currentUser: User | null;
  patientData: Patient | null;
  doctorData: Doctor | null;
  appointments: Appointment[];
  medicalRecords: MedicalRecord[];
  patients: Patient[];
  doctors: Doctor[];
  isAdmin: boolean;
  isAuthenticated: boolean;
  switchToPatient: (patientId: string) => void;
  switchToDoctor: (doctorId: string) => void;
  switchToAdmin: (adminId: string) => void;
  updatePatientData: (data: Partial<Patient>) => void;
  addHighRiskFactor: (factor: Omit<HighRiskFactor, 'id'>) => void;
  removeHighRiskFactor: (factorId: string) => void;
  scheduleAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  confirmAppointment: (appointmentId: string, doctorId: string) => void;
  cancelAppointment: (appointmentId: string) => void;
  addMedicalNote: (record: Omit<MedicalRecord, 'id'>) => void;
  addWeightRecord: (weight: number) => void;
  getPatientById: (id: string) => Patient | undefined;
  getPatientVaccinations: (patientId: string) => Vaccination[];
  addVaccination: (patientId: string, vaccination: Vaccination) => void;
  updateVaccination: (patientId: string, vaccinationId: string, updates: Partial<Vaccination>) => void;
  addGrowthRecord: (patientId: string, record: GrowthRecord) => void;
  getPrescribedTasksByPatientId: (patientId: string) => PrescribedTask[];
  addPrescribedTask: (task: Omit<PrescribedTask, 'id'>) => void;
  updatePrescribedTask: (task: PrescribedTask) => void;
  deletePrescribedTask: (taskId: string) => void;
  togglePrescribedTaskCompletion: (taskId: string) => void;
  login: (email: string, password: string) => boolean;
  createAccount: (userData: Partial<User>, password: string) => boolean;
  logout: () => void;
}
const AppContext = createContext<AppContextType | undefined>(undefined);
export const AppProvider: React.FC<{
  children: ReactNode;
}> = ({
  children
}) => {
  const [currentUser, setUser] = useState<User | null>(null);
  const [patientData, setPatientData] = useState<Patient | null>(null);
  const [doctorData, setDoctorData] = useState<Doctor | null>(null);
  const [appointments, setAppointmentsList] = useState<Appointment[]>([]);
  const [medicalRecords, setMedicalRecordsList] = useState<MedicalRecord[]>([]);
  const [patients, setPatientsList] = useState<Patient[]>([]);
  const [doctors, setDoctorsList] = useState<Doctor[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  // Initialize local storage on first load
  useEffect(() => {
    // Initialize local storage with default data
    initializeLocalStorage();
    initializeChatbotData();
    
    // Check if there's a current user in localStorage
    const savedUser = getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
      
      if (savedUser.role === 'patient') {
        const patientData = getPatientById(savedUser.id);
        if (patientData) {
          setPatientData(patientData);
          setAppointmentsList(getAppointmentsByPatientId(savedUser.id));
          setMedicalRecordsList(getMedicalRecordsByPatientId(savedUser.id));
        }
        setIsAdmin(false);
      } else if (savedUser.role === 'doctor') {
        const doctorData = getDoctorById(savedUser.id);
        if (doctorData) {
          setDoctorData(doctorData);
          setAppointmentsList(getAppointmentsByDoctorId(savedUser.id));
          setPatientsList(getPatients().filter(p => doctorData.patients?.includes(p.id)));
        }
        setIsAdmin(true);
      } else if (savedUser.role === 'admin') {
        setPatientsList(getPatients());
        setDoctorsList(getDoctors());
        setAppointmentsList(getAppointments());
        setIsAdmin(true);
      }
    }
    
    // Load all data for admin access
    setPatientsList(getPatients());
    setDoctorsList(getDoctors());
  }, []);
  const login = (email: string, password: string): boolean => {
    const userId = authenticateUser(email, password);
    if (!userId) return false;
    
    // Chercher l'utilisateur dans tous les types d'utilisateurs
    const patients = getPatients();
    const doctors = getDoctors();
    const admins = getAdmins();
    const allUsers = [...patients, ...doctors, ...admins];
    const user = allUsers.find(u => u.id === userId);
    
    if (user) {
      setUser(user);
      setCurrentUser(user);
      setIsAuthenticated(true);
      if (user.role === 'patient') {
        const patientData = getPatientById(user.id);
        if (patientData) {
          setPatientData(patientData);
          setAppointmentsList(getAppointmentsByPatientId(user.id));
          setMedicalRecordsList(getMedicalRecordsByPatientId(user.id));
        }
        setIsAdmin(false);
      } else if (user.role === 'doctor') {
        const doctorData = getDoctorById(user.id);
        if (doctorData) {
          setDoctorData(doctorData);
          setAppointmentsList(getAppointmentsByDoctorId(user.id));
          setPatientsList(getPatients().filter(p => doctorData.patients?.includes(p.id)));
        }
        setIsAdmin(true);
      } else if (user.role === 'admin') {
        // Pour les administrateurs, on accède à toutes les données
        setPatientsList(getPatients());
        setDoctorsList(getDoctors());
        setAppointmentsList(getAppointments());
        setIsAdmin(true);
      }
      return true;
    }
    return false;
  };
  const createAccount = (userData: Partial<User>, password: string): boolean => {
    if (!userData.email) return false;
    // Generate ID for the new user
    const userId = generateId();
    // Create user object
    const newUser: User = {
      id: userId,
      name: userData.name || 'Utilisateur',
      role: userData.role || 'patient',
      email: userData.email,
      ...(userData.role === 'doctor' ? {
        specialty: userData.specialty || 'Généraliste'
      } : {})
    };
    // Register authentication
    const registerSuccess = registerUser(userData.email, password, userId);
    if (!registerSuccess) return false;
    // Add user to the database
    addUser(newUser);
    // Log in the new user
    login(userData.email, password);
    return true;
  };
  const logout = () => {
    // Clear all user data from state
    setUser(null);
    setPatientData(null);
    setDoctorData(null);
    setAppointmentsList([]);
    setMedicalRecordsList([]);
    // Reset authentication state
    setIsAuthenticated(false);
    setIsAdmin(false);
    // Clear from local storage
    logoutStorage();
  };
  const switchToPatient = (patientId: string) => {
    const patient = getPatientById(patientId);
    if (patient) {
      setUser(patient);
      setCurrentUser(patient);
      setPatientData(patient);
      setDoctorData(null);
      setAppointmentsList(getAppointmentsByPatientId(patientId));
      setMedicalRecordsList(getMedicalRecordsByPatientId(patientId));
      setIsAdmin(false);
    }
  };
  const switchToDoctor = (doctorId: string) => {
    const doctor = getDoctorById(doctorId);
    if (doctor) {
      setUser(doctor);
      setCurrentUser(doctor);
      setDoctorData(doctor);
      setPatientData(null);
      setAppointmentsList(getAppointmentsByDoctorId(doctorId));
      setPatientsList(getPatients().filter(p => doctor.patients?.includes(p.id)));
      setIsAdmin(true);
    }
  };
  const switchToAdmin = (adminId: string) => {
    const admins = getAdmins();
    const admin = admins.find(u => u.id === adminId && u.role === 'admin');
    if (admin) {
      setUser(admin);
      setCurrentUser(admin);
      setDoctorData(null);
      setPatientData(null);
      setPatientsList(getPatients());
      setDoctorsList(getDoctors());
      setAppointmentsList(getAppointments());
      setIsAdmin(true);
    }
  };
  const updatePatientData = (data: Partial<Patient>) => {
    if (patientData) {
      const updatedPatient = {
        ...patientData,
        ...data
      };
      updatePatient(updatedPatient);
      setPatientData(updatedPatient);
    }
  };
  const addHighRiskFactor = (factor: Omit<HighRiskFactor, 'id'>) => {
    if (patientData) {
      const newFactor: HighRiskFactor = {
        id: generateId(),
        ...factor
      };
      const highRiskFactors = patientData.highRiskFactors || [];
      const updatedPatient = {
        ...patientData,
        isHighRisk: true,
        highRiskFactors: [...highRiskFactors, newFactor]
      };
      updatePatient(updatedPatient);
      setPatientData(updatedPatient);
    }
  };
  const removeHighRiskFactor = (factorId: string) => {
    if (patientData && patientData.highRiskFactors) {
      const filteredFactors = patientData.highRiskFactors.filter(f => f.id !== factorId);
      const updatedPatient = {
        ...patientData,
        isHighRisk: filteredFactors.length > 0,
        highRiskFactors: filteredFactors
      };
      updatePatient(updatedPatient);
      setPatientData(updatedPatient);
    }
  };
  const scheduleAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      id: generateId(),
      ...appointment
    };
    addAppointment(newAppointment);
    setAppointmentsList([...appointments, newAppointment]);
  };
  const confirmAppointment = (appointmentId: string, doctorId: string) => {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
      const updatedAppointment = {
        ...appointment,
        doctorId,
        confirmed: true
      };
      updateAppointment(updatedAppointment);
      setAppointmentsList(appointments.map(a => a.id === appointmentId ? updatedAppointment : a));
    }
  };
  const cancelAppointment = (appointmentId: string) => {
    deleteAppointment(appointmentId);
    setAppointmentsList(appointments.filter(a => a.id !== appointmentId));
  };
  const addMedicalNote = (record: Omit<MedicalRecord, 'id'>) => {
    const newRecord: MedicalRecord = {
      id: generateId(),
      ...record
    };
    addMedicalRecord(newRecord);
    setMedicalRecordsList([...medicalRecords, newRecord]);
  };
  const addWeightRecord = (weight: number) => {
    if (patientData) {
      const today = new Date().toISOString().split('T')[0];
      const weightHistory = patientData.weightHistory || [];
      const updatedHistory = [...weightHistory, {
        date: today,
        weight
      }];
      const updatedPatient = {
        ...patientData,
        weight,
        weightHistory: updatedHistory
      };
      updatePatient(updatedPatient);
      setPatientData(updatedPatient);
    }
  };
  // Prescribed Tasks functions
  const addPrescribedTaskContext = (taskData: Omit<PrescribedTask, 'id'>) => {
    const newTask: PrescribedTask = {
      id: generateId(),
      ...taskData
    };
    addPrescribedTask(newTask);
  };
  const updatePrescribedTaskContext = (task: PrescribedTask) => {
    updatePrescribedTask(task);
  };
  const deletePrescribedTaskContext = (taskId: string) => {
    deletePrescribedTask(taskId);
  };
  const togglePrescribedTaskCompletion = (taskId: string) => {
    toggleTaskCompletion(taskId);
  };
  return <AppContext.Provider value={{
    currentUser,
    patientData,
    doctorData,
    appointments,
    medicalRecords,
    patients,
    doctors,
    isAdmin,
    isAuthenticated,
    switchToPatient,
    switchToDoctor,
    switchToAdmin,
    updatePatientData,
    addHighRiskFactor,
    removeHighRiskFactor,
    scheduleAppointment,
    confirmAppointment,
    cancelAppointment,
    addMedicalNote,
    addWeightRecord,
    getPatientById,
    getPatientVaccinations,
    addVaccination,
    updateVaccination,
    addGrowthRecord,
    getPrescribedTasksByPatientId,
    addPrescribedTask: addPrescribedTaskContext,
    updatePrescribedTask: updatePrescribedTaskContext,
    deletePrescribedTask: deletePrescribedTaskContext,
    togglePrescribedTaskCompletion,
    login,
    createAccount,
    logout
  }}>
      {children}
    </AppContext.Provider>;
};
export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
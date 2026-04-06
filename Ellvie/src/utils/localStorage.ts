// Types for our data model
export interface User {
  id: string;
  name: string;
  role: 'patient' | 'doctor' | 'admin';
  email?: string;
  phone?: string;
  profileImage?: string;
  specialty?: string;
}
export interface Patient extends User {
  role: 'patient';
  bloodType?: string;
  weight?: number;
  height?: number;
  dueDate?: string;
  weeksPregant?: number;
  weightHistory?: {
    date: string;
    weight: number;
  }[];
  isHighRisk?: boolean;
  highRiskFactors?: HighRiskFactor[];
  birthDate?: string;
  phone?: string;
  growthRecords?: GrowthRecord[];
  vaccinations?: Vaccination[];
  medicalNotes?: MedicalNote[];
}
export interface Doctor extends User {
  role: 'doctor';
  specialty: string;
  patients?: string[]; // IDs of patients
}
export interface Admin extends User {
  role: 'admin';
}
export interface Appointment {
  id: string;
  patientId: string;
  doctorId?: string;
  title: string;
  date: string;
  time: string;
  type: 'checkup' | 'ultrasound' | 'test' | 'class' | 'other';
  notes?: string;
  confirmed?: boolean;
}
export interface HighRiskFactor {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high';
  notes?: string;
  monitoringFrequency?: 'daily' | 'weekly' | 'monthly';
  monitoringInstructions?: string;
}
export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  type: string;
  notes: string;
  doctorId?: string;
  attachments?: string[];
}
export interface AuthData {
  email: string;
  password: string;
  userId: string;
}
export interface MedicalNote {
  id: string;
  date: string;
  title: string;
  content: string;
  doctorId: string;
  confidential?: boolean;
}
export interface PrescribedTask {
  id: string;
  patientId: string;
  title: string;
  description: string;
  category: 'nutrition' | 'exercise' | 'medical' | 'wellbeing' | 'other';
  frequency: 'daily' | 'weekly' | 'monthly';
  duration: string;
  prescribedBy: string;
  prescribedDate: string;
  isCompleted: boolean;
  completedDate?: string;
}
export interface Advice {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'nutrition' | 'sleep' | 'activity' | 'wellbeing' | 'medical';
  weekRange?: {
    start: number;
    end: number;
  };
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface WellbeingQuiz {
  id: string;
  patientId: string;
  date: string;
  answers: number[];
  score: number;
  completed: boolean;
}
// Default data for initialization
const defaultUsers: User[] = [{
  id: '1',
  name: 'YAO Aline',
  role: 'patient',
  email: 'aline.yao@gmail.com'
}, {
  id: '2',
  name: 'Ouedraogo Oumar',
  role: 'doctor',
  email: 'oumar.ouedraogo@gmail.com',
  specialty: 'Obstétrique'
}, {
  id: '3',
  name: 'Maiga Ariane',
  role: 'admin',
  email: 'ariane.maiga@ellevie.com',
  specialty: 'Administration'
}];
const defaultPatients: Patient[] = [{
  id: '1',
  name: 'YAO Aline',
  role: 'patient',
  email: 'aline.yao@gmail.com',
  bloodType: 'A positif',
  weight: 68,
  height: 165,
  dueDate: '2024-03-15',
  weeksPregant: 24,
  weightHistory: [{
    date: '2023-10-15',
    weight: 60
  }, {
    date: '2023-11-15',
    weight: 62
  }, {
    date: '2023-12-15',
    weight: 64
  }, {
    date: '2024-01-01',
    weight: 65
  }, {
    date: '2024-01-15',
    weight: 66
  }, {
    date: '2024-02-01',
    weight: 68
  }],
  isHighRisk: false,
  highRiskFactors: [],
  birthDate: '1995-06-15',
  phone: '+226 70 12 34 56',
  growthRecords: [{
    id: '1',
    date: '2023-10-01',
    weight: 60,
    height: 165,
    headCircumference: 50
  }, {
    id: '2',
    date: '2023-11-01',
    weight: 62,
    height: 166,
    headCircumference: 51
  }],
  vaccinations: [{
    id: '1',
    name: 'Tétanos-Diphtérie-Coqueluche',
    date: '2023-09-01',
    doseNumber: 1,
    status: 'completed'
  }, {
    id: '2',
    name: 'Grippe',
    date: '2023-10-15',
    doseNumber: 1,
    status: 'completed'
  }],
  medicalNotes: [{
    id: '1',
    date: '2023-10-01',
    title: 'Première consultation',
    content: 'Grossesse confirmée. Tout se passe bien. Conseils nutritionnels donnés.',
    doctorId: '2',
    confidential: false
  }, {
    id: '2',
    date: '2023-12-15',
    title: 'Échographie 2ème trimestre',
    content: 'Échographie normale. Bébé se développe bien. Tension artérielle normale.',
    doctorId: '2',
    confidential: true
  }]
}, {
  id: '4',
  name: 'Kone Fatou',
  role: 'patient',
  email: 'fatou.kone@gmail.com',
  bloodType: 'O positif',
  weight: 72,
  height: 168,
  dueDate: '2024-04-20',
  weeksPregant: 18,
  weightHistory: [{
    date: '2023-12-01',
    weight: 65
  }, {
    date: '2024-01-01',
    weight: 67
  }, {
    date: '2024-02-01',
    weight: 70
  }, {
    date: '2024-02-15',
    weight: 72
  }],
  isHighRisk: true,
  highRiskFactors: [{
    id: '1',
    name: 'Diabète gestationnel',
    severity: 'high',
    notes: 'Diabète diagnostiqué à 16 semaines',
    monitoringFrequency: 'daily',
    monitoringInstructions: 'Surveillance glycémique 4 fois par jour'
  }],
  birthDate: '1992-03-22',
  phone: '+226 70 23 45 67',
  growthRecords: [{
    id: '3',
    date: '2023-12-01',
    weight: 65,
    height: 168,
    headCircumference: 52
  }],
  vaccinations: [{
    id: '3',
    name: 'Tétanos-Diphtérie-Coqueluche',
    date: '2023-11-15',
    doseNumber: 1,
    status: 'completed'
  }],
  medicalNotes: [{
    id: '3',
    date: '2024-01-15',
    title: 'Diagnostic diabète gestationnel',
    content: 'Glycémie à jeun élevée. Mise en place d\'un régime adapté et surveillance glycémique.',
    doctorId: '2',
    confidential: true
  }]
}, {
  id: '5',
  name: 'Traore Aminata',
  role: 'patient',
  email: 'aminata.traore@gmail.com',
  bloodType: 'B positif',
  weight: 75,
  height: 170,
  dueDate: '2024-05-10',
  weeksPregant: 12,
  weightHistory: [{
    date: '2024-01-01',
    weight: 70
  }, {
    date: '2024-02-01',
    weight: 72
  }, {
    date: '2024-02-15',
    weight: 75
  }],
  isHighRisk: false,
  highRiskFactors: [],
  birthDate: '1990-08-10',
  phone: '+226 70 34 56 78',
  growthRecords: [{
    id: '4',
    date: '2024-01-01',
    weight: 70,
    height: 170,
    headCircumference: 53
  }],
  vaccinations: [{
    id: '4',
    name: 'Tétanos-Diphtérie-Coqueluche',
    date: '2024-01-20',
    doseNumber: 1,
    status: 'completed'
  }],
  medicalNotes: [{
    id: '4',
    date: '2024-01-20',
    title: 'Première consultation',
    content: 'Grossesse confirmée. Échographie normale. Conseils nutritionnels donnés.',
    doctorId: '2',
    confidential: false
  }]
}];
const defaultDoctors: Doctor[] = [{
  id: '2',
  name: 'Ouedraogo Oumar',
  role: 'doctor',
  specialty: 'Obstétrique-Gynécologie',
  email: 'oumar.ouedraogo@gmail.com',
  patients: ['1', '4', '5']
}];
const defaultAdmins: User[] = [{
  id: '3',
  name: 'Maiga Ariane',
  role: 'admin',
  email: 'ariane.maiga@ellevie.com',
  specialty: 'Administration'
}];
const defaultAppointments: Appointment[] = [{
  id: '1',
  patientId: '1',
  doctorId: '2',
  title: 'Échographie 3ème trimestre',
  date: '2024-02-15',
  time: '10:30',
  type: 'ultrasound',
  confirmed: true
}, {
  id: '2',
  patientId: '1',
  doctorId: '2',
  title: 'Consultation de suivi',
  date: '2024-02-22',
  time: '14:00',
  type: 'checkup',
  confirmed: true
}, {
  id: '3',
  patientId: '1',
  title: 'Cours de préparation à l\'accouchement',
  date: '2024-02-28',
  time: '16:00',
  type: 'class',
  confirmed: false
}, {
  id: '4',
  patientId: '4',
  doctorId: '2',
  title: 'Suivi diabète gestationnel',
  date: '2024-02-20',
  time: '09:00',
  type: 'checkup',
  confirmed: true
}, {
  id: '5',
  patientId: '4',
  doctorId: '2',
  title: 'Échographie 2ème trimestre',
  date: '2024-03-05',
  time: '11:30',
  type: 'ultrasound',
  confirmed: true
}, {
  id: '6',
  patientId: '5',
  doctorId: '2',
  title: 'Première consultation',
  date: '2024-02-25',
  time: '15:00',
  type: 'checkup',
  confirmed: true
}];
const defaultMedicalRecords: MedicalRecord[] = [{
  id: '1',
  patientId: '1',
  date: '2024-01-15',
  type: 'Consultation',
  notes: 'Tout se passe bien. Poids: 66kg. Tension artérielle normale. Mouvements fœtaux normaux.',
  doctorId: '2'
}, {
  id: '2',
  patientId: '4',
  date: '2024-01-15',
  type: 'Consultation',
  notes: 'Diagnostic diabète gestationnel. Glycémie à jeun: 1.26 g/l. Mise en place d\'un régime adapté.',
  doctorId: '2'
}, {
  id: '3',
  patientId: '4',
  date: '2024-02-01',
  type: 'Suivi diabète',
  notes: 'Glycémie stabilisée avec le régime. Poids: 72kg. Surveillance continue nécessaire.',
  doctorId: '2'
}, {
  id: '4',
  patientId: '5',
  date: '2024-01-20',
  type: 'Première consultation',
  notes: 'Grossesse confirmée. Échographie normale. Conseils nutritionnels donnés.',
  doctorId: '2'
}];
const defaultPrescribedTasks: PrescribedTask[] = [{
  id: '1',
  patientId: '1',
  title: 'Exercices de respiration',
  description: 'Pratiquer la respiration abdominale 10 minutes par jour',
  category: 'exercise',
  frequency: 'daily',
  duration: '10 minutes',
  prescribedBy: 'Dr. Ouedraogo Oumar',
  prescribedDate: '2024-01-15',
  isCompleted: false
}, {
  id: '2',
  patientId: '1',
  title: 'Surveillance tension artérielle',
  description: 'Mesurer la tension artérielle matin et soir',
  category: 'medical',
  frequency: 'daily',
  duration: '5 minutes',
  prescribedBy: 'Dr. Ouedraogo Oumar',
  prescribedDate: '2024-01-15',
  isCompleted: true,
  completedDate: '2024-02-01'
}, {
  id: '3',
  patientId: '1',
  title: 'Prise de poids',
  description: 'Se peser une fois par semaine',
  category: 'medical',
  frequency: 'weekly',
  duration: '2 minutes',
  prescribedBy: 'Dr. Ouedraogo Oumar',
  prescribedDate: '2024-01-15',
  isCompleted: false
}];
const defaultAdvice: Advice[] = [{
  id: '1',
  title: 'Développement du bébé - Semaine 24',
  summary: 'Votre bébé peut maintenant entendre des sons extérieurs.',
  content: 'À 24 semaines, votre bébé mesure environ 30 cm et pèse 600g. Ses oreilles sont maintenant fonctionnelles et il peut entendre votre voix et les sons extérieurs. C\'est le moment idéal pour lui parler, chanter ou écouter de la musique douce.',
  category: 'wellbeing',
  weekRange: { start: 24, end: 26 },
  imageUrl: 'https://images.unsplash.com/photo-1584559582128-b8be739912e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  isActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}, {
  id: '2',
  title: 'Préparation à l\'accouchement',
  summary: 'Exercices simples pour renforcer le plancher pelvien.',
  content: 'Les exercices de Kegel sont essentiels pour renforcer votre plancher pelvien. Pratiquez 3 séries de 10 contractions par jour. Cela vous aidera pendant l\'accouchement et la récupération post-partum.',
  category: 'activity',
  weekRange: { start: 20, end: 40 },
  imageUrl: 'https://images.unsplash.com/photo-1544767432-1d6c6e076081?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  isActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}, {
  id: '3',
  title: 'Alimentation équilibrée',
  summary: 'Conseils nutritionnels pour le troisième trimestre.',
  content: 'Privilégiez les protéines maigres, les légumes verts et les céréales complètes. Évitez les aliments crus et limitez la caféine. Buvez au moins 2 litres d\'eau par jour.',
  category: 'nutrition',
  weekRange: { start: 28, end: 40 },
  imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  isActive: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}];
const defaultWellbeingQuizzes: WellbeingQuiz[] = [{
  id: '1',
  patientId: '1',
  date: '2024-02-01',
  answers: [3, 2, 3, 2, 3],
  score: 75,
  completed: true
}];
const defaultAuth: AuthData[] = [{
  email: 'aline.yao@gmail.com',
  password: 'password123',
  userId: '1'
}, {
  email: 'oumar.ouedraogo@gmail.com',
  password: 'password123',
  userId: '2'
}, {
  email: 'ariane.maiga@ellevie.com',
  password: 'admin123',
  userId: '3'
}];
// Local storage keys
const USERS_KEY = 'ellevie_users';
const PATIENTS_KEY = 'ellevie_patients';
const DOCTORS_KEY = 'ellevie_doctors';
const ADMINS_KEY = 'ellevie_admins';
const APPOINTMENTS_KEY = 'ellevie_appointments';
const MEDICAL_RECORDS_KEY = 'ellevie_medical_records';
const PRESCRIBED_TASKS_KEY = 'ellevie_prescribed_tasks';
const ADVICE_KEY = 'ellevie_advice';
const WELLBEING_QUIZZES_KEY = 'ellevie_wellbeing_quizzes';
const CURRENT_USER_KEY = 'ellevie_current_user';
const AUTH_KEY = 'ellevie_auth';
// Initialize local storage with default data if empty
export const initializeLocalStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem(PATIENTS_KEY)) {
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(defaultPatients));
  }
  if (!localStorage.getItem(DOCTORS_KEY)) {
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(defaultDoctors));
  }
  if (!localStorage.getItem(ADMINS_KEY)) {
    localStorage.setItem(ADMINS_KEY, JSON.stringify(defaultAdmins));
  }
  if (!localStorage.getItem(APPOINTMENTS_KEY)) {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(defaultAppointments));
  }
  if (!localStorage.getItem(MEDICAL_RECORDS_KEY)) {
    localStorage.setItem(MEDICAL_RECORDS_KEY, JSON.stringify(defaultMedicalRecords));
  }
  if (!localStorage.getItem(PRESCRIBED_TASKS_KEY)) {
    localStorage.setItem(PRESCRIBED_TASKS_KEY, JSON.stringify(defaultPrescribedTasks));
  }
  if (!localStorage.getItem(ADVICE_KEY)) {
    localStorage.setItem(ADVICE_KEY, JSON.stringify(defaultAdvice));
  }
  if (!localStorage.getItem(WELLBEING_QUIZZES_KEY)) {
    localStorage.setItem(WELLBEING_QUIZZES_KEY, JSON.stringify(defaultWellbeingQuizzes));
  }
  if (!localStorage.getItem(AUTH_KEY)) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(defaultAuth));
  }
};
// Generic get function
const getFromLocalStorage = <T,>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};
// Generic set function
const setToLocalStorage = <T,>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};
// User functions
export const getUsers = (): User[] => getFromLocalStorage<User>(USERS_KEY);
export const setUsers = (users: User[]): void => setToLocalStorage(USERS_KEY, users);
export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
};
export const setCurrentUser = (user: User): void => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};
// Authentication functions
export const getAuth = (): AuthData[] => getFromLocalStorage<AuthData>(AUTH_KEY);
export const setAuth = (auth: AuthData[]): void => setToLocalStorage(AUTH_KEY, auth);
export const authenticateUser = (email: string, password: string): string | null => {
  const authData = getAuth();
  const userAuth = authData.find(auth => auth.email === email && auth.password === password);
  return userAuth ? userAuth.userId : null;
};
export const registerUser = (email: string, password: string, userId: string): boolean => {
  const authData = getAuth();
  // Check if email already exists
  if (authData.some(auth => auth.email === email)) {
    return false;
  }
  const newAuth: AuthData = {
    email,
    password,
    userId
  };
  authData.push(newAuth);
  setAuth(authData);
  return true;
};
export const addUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  setUsers(users);
  // If it's a patient, also add to patients collection
  if (user.role === 'patient') {
    const patients = getPatients();
    patients.push(user as Patient);
    setPatients(patients);
  }
  // If it's a doctor, also add to doctors collection
  if (user.role === 'doctor' && 'specialty' in user) {
    const doctors = getDoctors();
    doctors.push(user as Doctor);
    setDoctors(doctors);
  }
  // If it's an admin, also add to admins collection
  if (user.role === 'admin') {
    const admins = getAdmins();
    admins.push(user as Admin);
    setAdmins(admins);
  }
};
// Patient functions
export const getPatients = (): Patient[] => getFromLocalStorage<Patient>(PATIENTS_KEY);
export const setPatients = (patients: Patient[]): void => setToLocalStorage(PATIENTS_KEY, patients);
export const getPatientById = (id: string): Patient | undefined => {
  const patients = getPatients();
  return patients.find(patient => patient.id === id);
};
export const updatePatient = (updatedPatient: Patient): void => {
  const patients = getPatients();
  const index = patients.findIndex(p => p.id === updatedPatient.id);
  if (index !== -1) {
    patients[index] = updatedPatient;
    setPatients(patients);
  }
};
export const getPatientVaccinations = (patientId: string): Vaccination[] => {
  const patient = getPatientById(patientId);
  return patient?.vaccinations || [];
};
export const addVaccination = (patientId: string, vaccination: Vaccination): void => {
  const patient = getPatientById(patientId);
  if (patient) {
    const vaccinations = patient.vaccinations || [];
    patient.vaccinations = [...vaccinations, vaccination];
    updatePatient(patient);
  }
};
export const updateVaccination = (patientId: string, vaccinationId: string, updates: Partial<Vaccination>): void => {
  const patient = getPatientById(patientId);
  if (patient && patient.vaccinations) {
    const index = patient.vaccinations.findIndex(v => v.id === vaccinationId);
    if (index !== -1) {
      patient.vaccinations[index] = {
        ...patient.vaccinations[index],
        ...updates
      };
      updatePatient(patient);
    }
  }
};
export const addGrowthRecord = (patientId: string, record: GrowthRecord): void => {
  const patient = getPatientById(patientId);
  if (patient) {
    const growthRecords = patient.growthRecords || [];
    patient.growthRecords = [...growthRecords, record];
    updatePatient(patient);
  }
};
export const addMedicalNote = (patientId: string, note: MedicalNote): void => {
  const patient = getPatientById(patientId);
  if (patient) {
    const medicalNotes = patient.medicalNotes || [];
    patient.medicalNotes = [...medicalNotes, note];
    updatePatient(patient);
  }
};
// Doctor functions
export const getDoctors = (): Doctor[] => getFromLocalStorage<Doctor>(DOCTORS_KEY);
export const setDoctors = (doctors: Doctor[]): void => setToLocalStorage(DOCTORS_KEY, doctors);
export const getDoctorById = (id: string): Doctor | undefined => {
  const doctors = getDoctors();
  return doctors.find(doctor => doctor.id === id);
};
export const getAdmins = (): Admin[] => getFromLocalStorage<Admin>(ADMINS_KEY);
export const setAdmins = (admins: Admin[]): void => setToLocalStorage(ADMINS_KEY, admins);
export const getAdminById = (id: string): Admin | undefined => {
  const admins = getAdmins();
  return admins.find(admin => admin.id === id);
};
// Appointment functions
export const getAppointments = (): Appointment[] => getFromLocalStorage<Appointment>(APPOINTMENTS_KEY);
export const setAppointments = (appointments: Appointment[]): void => setToLocalStorage(APPOINTMENTS_KEY, appointments);
export const getAppointmentsByPatientId = (patientId: string): Appointment[] => {
  const appointments = getAppointments();
  return appointments.filter(appointment => appointment.patientId === patientId);
};
export const getAppointmentsByDoctorId = (doctorId: string): Appointment[] => {
  const appointments = getAppointments();
  return appointments.filter(appointment => appointment.doctorId === doctorId);
};
export const addAppointment = (appointment: Appointment): void => {
  const appointments = getAppointments();
  appointments.push(appointment);
  setAppointments(appointments);
};
export const updateAppointment = (updatedAppointment: Appointment): void => {
  const appointments = getAppointments();
  const index = appointments.findIndex(a => a.id === updatedAppointment.id);
  if (index !== -1) {
    appointments[index] = updatedAppointment;
    setAppointments(appointments);
  }
};
export const deleteAppointment = (appointmentId: string): void => {
  const appointments = getAppointments();
  const filteredAppointments = appointments.filter(a => a.id !== appointmentId);
  setAppointments(filteredAppointments);
};
// Medical record functions
export const getMedicalRecords = (): MedicalRecord[] => getFromLocalStorage<MedicalRecord>(MEDICAL_RECORDS_KEY);
export const setMedicalRecords = (records: MedicalRecord[]): void => setToLocalStorage(MEDICAL_RECORDS_KEY, records);
export const getMedicalRecordsByPatientId = (patientId: string): MedicalRecord[] => {
  const records = getMedicalRecords();
  return records.filter(record => record.patientId === patientId);
};
export const addMedicalRecord = (record: MedicalRecord): void => {
  const records = getMedicalRecords();
  records.push(record);
  setMedicalRecords(records);
};
// Prescribed Tasks functions
export const getPrescribedTasks = (): PrescribedTask[] => getFromLocalStorage<PrescribedTask>(PRESCRIBED_TASKS_KEY);
export const setPrescribedTasks = (tasks: PrescribedTask[]): void => setToLocalStorage(PRESCRIBED_TASKS_KEY, tasks);
export const getPrescribedTasksByPatientId = (patientId: string): PrescribedTask[] => {
  const tasks = getPrescribedTasks();
  return tasks.filter(task => task.patientId === patientId);
};
export const addPrescribedTask = (task: PrescribedTask): void => {
  const tasks = getPrescribedTasks();
  tasks.push(task);
  setPrescribedTasks(tasks);
};
export const updatePrescribedTask = (updatedTask: PrescribedTask): void => {
  const tasks = getPrescribedTasks();
  const index = tasks.findIndex(t => t.id === updatedTask.id);
  if (index !== -1) {
    tasks[index] = updatedTask;
    setPrescribedTasks(tasks);
  }
};
export const deletePrescribedTask = (taskId: string): void => {
  const tasks = getPrescribedTasks();
  const filteredTasks = tasks.filter(t => t.id !== taskId);
  setPrescribedTasks(filteredTasks);
};
export const toggleTaskCompletion = (taskId: string): void => {
  const tasks = getPrescribedTasks();
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.isCompleted = !task.isCompleted;
    task.completedDate = task.isCompleted ? new Date().toISOString() : undefined;
    setPrescribedTasks(tasks);
  }
};
export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
// Clear user session
export const logout = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
export interface GrowthRecord {
  id: string;
  date: string;
  weight: number;
  height: number;
  headCircumference: number;
  notes?: string;
}
export interface Vaccination {
  id: string;
  name: string;
  date: string;
  doseNumber: number;
  status: 'pending' | 'completed';
  notes?: string;
}
// Advice functions
export const getAdvice = (): Advice[] => getFromLocalStorage<Advice>(ADVICE_KEY);
export const setAdvice = (advice: Advice[]): void => setToLocalStorage(ADVICE_KEY, advice);
export const getAdviceByCategory = (category: string): Advice[] => {
  const advice = getAdvice();
  return advice.filter(a => a.category === category && a.isActive);
};
export const getAdviceByWeek = (week: number): Advice[] => {
  const advice = getAdvice();
  return advice.filter(a => 
    a.isActive && 
    (!a.weekRange || (week >= a.weekRange.start && week <= a.weekRange.end))
  );
};
export const addAdvice = (adviceData: Omit<Advice, 'id' | 'createdAt' | 'updatedAt'>): void => {
  const advice = getAdvice();
  const newAdvice: Advice = {
    id: generateId(),
    ...adviceData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  advice.push(newAdvice);
  setAdvice(advice);
};
export const updateAdvice = (id: string, updates: Partial<Advice>): void => {
  const advice = getAdvice();
  const index = advice.findIndex(a => a.id === id);
  if (index !== -1) {
    advice[index] = {
      ...advice[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    setAdvice(advice);
  }
};
export const deleteAdvice = (id: string): void => {
  const advice = getAdvice();
  const filteredAdvice = advice.filter(a => a.id !== id);
  setAdvice(filteredAdvice);
};
// Wellbeing Quiz functions
export const getWellbeingQuizzes = (): WellbeingQuiz[] => getFromLocalStorage<WellbeingQuiz>(WELLBEING_QUIZZES_KEY);
export const setWellbeingQuizzes = (quizzes: WellbeingQuiz[]): void => setToLocalStorage(WELLBEING_QUIZZES_KEY, quizzes);

export const getWellbeingQuizzesByPatientId = (patientId: string): WellbeingQuiz[] => {
  const quizzes = getWellbeingQuizzes();
  return quizzes.filter(q => q.patientId === patientId);
};

export const addWellbeingQuiz = (quizData: Omit<WellbeingQuiz, 'id'>): void => {
  const quizzes = getWellbeingQuizzes();
  const newQuiz: WellbeingQuiz = {
    id: generateId(),
    ...quizData
  };
  quizzes.push(newQuiz);
  setWellbeingQuizzes(quizzes);
};

export const updateWellbeingQuiz = (id: string, updates: Partial<WellbeingQuiz>): void => {
  const quizzes = getWellbeingQuizzes();
  const index = quizzes.findIndex(q => q.id === id);
  if (index !== -1) {
    quizzes[index] = {
      ...quizzes[index],
      ...updates
    };
    setWellbeingQuizzes(quizzes);
  }
};

export const deleteWellbeingQuiz = (id: string): void => {
  const quizzes = getWellbeingQuizzes();
  const filteredQuizzes = quizzes.filter(q => q.id !== id);
  setWellbeingQuizzes(filteredQuizzes);
};
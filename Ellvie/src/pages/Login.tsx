import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User } from '../utils/localStorage';
export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    login,
    createAccount
  } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'patient' as 'patient' | 'doctor' | 'admin',
    specialty: ''
  });
  const [error, setError] = useState('');
  // Récupérer l'URL de redirection si elle existe
  const from = location.state?.from || '/';
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isLogin) {
      // Login
      if (!formData.email || !formData.password) {
        setError('Veuillez remplir tous les champs');
        return;
      }
      const success = login(formData.email, formData.password);
      if (success) {
        // Rediriger vers la page d'origine ou la page d'accueil
        navigate(from);
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } else {
      // Sign up
      if (!formData.email || !formData.password || !formData.name) {
        setError('Veuillez remplir tous les champs obligatoires');
        return;
      }
      if (formData.role === 'doctor' && !formData.specialty) {
        setError('Veuillez indiquer votre spécialité');
        return;
      }
      const newUser: Partial<User> = {
        name: formData.name,
        email: formData.email,
        role: formData.role
      };
      if (formData.role === 'doctor') {
        newUser.specialty = formData.specialty;
      }
      const success = createAccount(newUser, formData.password);
      if (success) {
        // Rediriger vers la page d'accueil après inscription
        navigate('/');
      } else {
        setError('Cet email est déjà utilisé');
      }
    }
  };
  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
  };
  return <div className="min-h-screen flex flex-col items-center justify-center bg-[#F0F9FF] p-4">
      <div className="absolute top-0 left-0 w-full h-64 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWJzdHJhY3QlMjBibHVlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60')] bg-cover opacity-10 z-0"></div>
      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1E40AF]">Ellevie</h1>
          <p className="text-[#3B82F6] mt-2">Votre compagnon de grossesse</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-[#1E40AF] mb-6">
            {isLogin ? 'Connexion' : 'Créer un compte'}
          </h2>
          {error && <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>}
          <form onSubmit={handleSubmit}>
            {!isLogin && <>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-1">
                    Nom complet
                  </label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Prénom Nom" />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-1">
                    Je suis
                  </label>
                  <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="patient">Une patiente</option>
                    <option value="doctor">Un professionnel de santé</option>
                    <option value="admin">Un administrateur</option>
                  </select>
                </div>
                {(formData.role === 'doctor' || formData.role === 'admin') && <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      Spécialité
                    </label>
                    <input type="text" name="specialty" value={formData.specialty} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={formData.role === 'admin' ? 'Administration' : 'Obstétrique, Sage-femme, etc.'} />
                  </div>}
              </>}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Email
              </label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="exemple@email.com" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Mot de passe
              </label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-[#3B82F6] text-white py-3 rounded-lg font-medium mt-2 hover:bg-[#2563EB] transition-colors">
              {isLogin ? 'Se connecter' : 'Créer un compte'}
            </button>
          </form>
          <div className="mt-6 text-center">
            <button onClick={toggleMode} className="text-[#3B82F6] hover:underline">
              {isLogin ? "Je n'ai pas de compte" : "J'ai déjà un compte"}
            </button>
          </div>
        </div>
      </div>
    </div>;
}
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorService } from '../services/authService.js';
import { toast } from 'react-toastify';
import { Button, Card, Loading } from '../components/ui/index.js';
import { FaUser, FaEdit, FaCheckCircle, FaClock, FaIdCard, FaKey } from 'react-icons/fa';
import { CardProfile } from '../components/profile/CardProfile.jsx';
import FormProfile from '../components/profile/FormProfile.jsx';
import CardPassword from '../components/profile/CardPassword.jsx';

const Profile = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const navigate = useNavigate();

  const fetchProfile = useCallback(async () => {
    try {
      const response = await doctorService.getPerfil();
      
      // La respuesta directa contiene los datos del doctor
      const doctorData = response.doctor || response;
      setDoctor(doctorData);
    } catch (error) {
      toast.error('Error al cargar el perfil');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasLoaded) {
      fetchProfile();
      setHasLoaded(true);
    }
  }, [hasLoaded, fetchProfile]);

  const handleActualizar = () => {
    fetchProfile();
    setEditing(false);
    toast.success('Perfil actualizado correctamente');
  };

  if (loading) {
    return <Loading size="lg" text="Cargando perfil..." />;
  }

  if (!doctor) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Card>
          <Card.Body className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No se pudo cargar el perfil</h2>
            <Button onClick={() => navigate('/dashboard-doctor')}>
              Volver al Dashboard
            </Button>
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-teal-600 to-blue-700 px-6 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="bg-white rounded-full p-4 shadow-lg">
                  <FaUser className="text-teal-600 text-3xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Mi Perfil</h1>
                  <p className="text-teal-100 text-lg">Doctor</p>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                      doctor.estado === 'aprobado' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {doctor.estado === 'aprobado' ? (
                        <><FaCheckCircle className="inline mr-1" />Aprobado</>
                      ) : (
                        <><FaClock className="inline mr-1" />Pendiente</>
                      )}
                    </span>
                    <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                      <FaIdCard className="inline mr-1" />ID: {doctor._id?.slice(-6)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                {!editing && (
                  <Button onClick={() => setEditing(true)}>
                    <FaEdit className="mr-2" />
                    Editar Perfil
                  </Button>
                )}
                {editing && (
                  <Button onClick={() => setEditing(false)} variant="secondary">
                    Cancelar
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Profile Info */}
          <div className="space-y-6">
            {editing ? (
              <Card>
                <Card.Header>
                  <h3 className="text-lg font-semibold text-gray-900">Editar Información</h3>
                </Card.Header>
                <Card.Body>
                  <FormProfile doctor={doctor} onActualizar={handleActualizar} />
                </Card.Body>
              </Card>
            ) : (
              <CardProfile doctor={doctor} />
            )}
          </div>

          {/* Right Column - Password Change */}
          <div className="space-y-6">
            <Card>
              <Card.Header>
                <h3 className="text-lg font-semibold text-gray-900">
                  <FaKey className="inline mr-2" />
                  Cambiar Contraseña
                </h3>
              </Card.Header>
              <Card.Body>
                <CardPassword />
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

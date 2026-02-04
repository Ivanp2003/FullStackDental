const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Conectar a MongoDB
mongoose.connect('mongodb://localhost:27017/consultorio')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error al conectar:', err));

// Definir schema de paciente (simplificado)
const pacienteSchema = new mongoose.Schema({
  nombre: String,
  apellido: String,
  cedula: String,
  emailPaciente: String,
  passwordPaciente: String,
  telefono: String,
  fechaNacimiento: Date,
  genero: String,
  confirmado: Boolean,
  token: String,
  estadoPaciente: Boolean,
  rol: String
}, { collection: 'pacientes' });

const Paciente = mongoose.model('Paciente', pacienteSchema);

async function crearPacienteTest() {
  try {
    // Eliminar paciente si existe
    await Paciente.deleteOne({ emailPaciente: 'test@confirmado.com' });
    
    // Crear paciente confirmado
    const passwordEncriptado = await bcrypt.hash('123456', 10);
    
    const paciente = new Paciente({
      nombre: 'Test',
      apellido: 'Confirmado',
      cedula: '1111111111',
      emailPaciente: 'test@confirmado.com',
      passwordPaciente: passwordEncriptado,
      telefono: '111111111',
      fechaNacimiento: new Date('1990-01-01'),
      genero: 'Masculino',
      confirmado: true,
      token: null,
      estadoPaciente: true,
      rol: 'paciente'
    });
    
    await paciente.save();
    console.log('✅ Paciente de prueba creado exitosamente');
    console.log('📧 Email: test@confirmado.com');
    console.log('🔑 Password: 123456');
    
  } catch (error) {
    console.error('❌ Error al crear paciente:', error);
  } finally {
    mongoose.disconnect();
  }
}

crearPacienteTest();

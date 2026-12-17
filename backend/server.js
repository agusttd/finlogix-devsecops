const express = require('express');
const app = express();
app.use(express.json());

// El secreto llega por variable de entorno (inyectado desde SSM en AWS), nunca quemado en código
const JWT_SECRET = process.env.JWT_SECRET || 'runtime-not-configured';

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'LogixPay-API', timestamp: new Date().toISOString() });
});

app.post('/api/v1/auth/login', (req, res) => {
  const { user } = req.body || {};
  res.status(200).json({
    message: 'Autenticación simulada exitosa',
    user: user || 'transportista-demo',
    tokenMode: JWT_SECRET !== 'runtime-not-configured' ? 'ssm-loaded' : 'fallback'
  });
});

app.get('/api/v1/liquidaciones', (req, res) => {
  res.status(200).json({
    liquidaciones: [
      { id: 'LIQ-1001', ruta: 'Temuco - Santiago', monto: 450000, estado: 'Pagada' },
      { id: 'LIQ-1002', ruta: 'Gorbea - Concepción', monto: 280000, estado: 'Aprobada' }
    ]
  });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => console.log(`LogixPay-API corriendo en puerto ${PORT}`));
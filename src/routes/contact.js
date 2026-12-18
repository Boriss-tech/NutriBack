import { Router } from 'express'

const router = Router()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Recibe solicitudes de contacto / agenda desde el sitio.
// TODO: enviar por correo o guardar en base de datos.
router.post('/', (req, res) => {
  const { nombre, email, telefono, mensaje } = req.body ?? {}

  const errors = []
  if (typeof nombre !== 'string' || !nombre.trim()) errors.push('nombre es obligatorio')
  if (typeof email !== 'string' || !EMAIL_RE.test(email)) errors.push('email no es válido')
  if (typeof mensaje !== 'string' || !mensaje.trim()) errors.push('mensaje es obligatorio')

  if (errors.length) {
    return res.status(400).json({ error: errors.join(', ') })
  }

  const solicitud = {
    nombre: nombre.trim(),
    email: email.trim(),
    telefono: typeof telefono === 'string' ? telefono.trim() : undefined,
    mensaje: mensaje.trim(),
    recibido: new Date().toISOString(),
  }

  console.log('Nueva solicitud de contacto:', solicitud)
  res.status(201).json({ ok: true })
})

export default router

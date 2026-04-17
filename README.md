# MedClinic — Sistema de gestión de consultorios

## Cómo subir a Render (gratis, paso a paso)

### 1. Subí el proyecto a GitHub
1. Creá una cuenta en [github.com](https://github.com) si no tenés
2. Creá un nuevo repositorio (botón verde "New")
3. Subí todos los archivos de esta carpeta al repo

### 2. Deploy en Render
1. Creá cuenta en [render.com](https://render.com)
2. Click en **"New +"** → **"Static Site"**
3. Conectá tu cuenta de GitHub y seleccioná el repositorio
4. Completá así:
   - **Name:** medclinic (o el nombre que quieras)
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **"Create Static Site"**
6. Render te da una URL pública del tipo `medclinic.onrender.com`

¡Listo! Podés compartir ese link con quien quieras.

---

## Cuentas de demo

| Email            | Contraseña | Rol            | Acceso                                      |
|------------------|------------|----------------|---------------------------------------------|
| root@demo.com    | 1234       | Administrador  | Todo: dashboard, agenda, turnos, pacientes, reportes |
| medico@demo.com  | 1234       | Médico         | Agenda, turnos (atender/suspender), pacientes |
| admin@demo.com   | 1234       | Administrativo | Agenda, turnos (crear/eliminar), pacientes  |

---

## Desarrollo local

```bash
npm install
npm run dev
```

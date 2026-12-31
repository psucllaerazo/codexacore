# Codexa Core 2.0 — alcance y plan de implementación

## Posicionamiento

Codexa es una consultora tecnológica y desarrolladora de software que entiende el negocio antes de proponer soluciones. Resuelve problemas, rescata proyectos inconclusos, moderniza sistemas, automatiza procesos e integra IA y datos.

## Diseño

- Conservar el logotipo original, la paleta carbón #121414, violeta #9028e9 y lavanda #ddb7ff, así como la transición del logo desde el centro hasta el menú.
- Mantener la experiencia inmersiva inicial y añadir acceso inmediato al diagnóstico, navegación móvil, contenido accesible y alternativa de movimiento reducido.
- Evolucionar la jerarquía visual, la legibilidad, el espaciado y los servicios mediante una cuadrícula bento.
- Software & Engineering, AI & Automation, Business & Technology Consulting (incluye datos), Rescate tecnológico, Branding & Growth.
- Branding, redes sociales y Ads son una oferta piloto, sujeta a evaluación; no afirmar experiencia aún no adquirida.

## Prototipo actual

Abrir `prototype/index.html` desde un servidor estático local. Rutas de demostración: página pública, `?view=form` y `?view=crm`. No hay persistencia, reservas reales, autenticación ni envío de datos. Las métricas y prospectos son ficticios. El activo de Hexa Projects procede de la versión anterior.

## Flujo comercial

Ads / SEO / redes / referidos -> sitio público o landing comercial -> diagnóstico condicional -> datos de contacto y consentimiento -> disponibilidad real -> reserva -> CRM -> seguimiento -> reunión -> propuesta -> cierre -> proyecto.

### Diagnóstico

1. Situación: idea, proyecto definido, proyecto en curso, análisis del negocio, automatización, crecimiento.
2. Descripción contextual.
3. Contacto: nombre, empresa opcional, correo y teléfono. Consentimiento claro para gestionar la solicitud.
4. Fecha y horario disponibles en zona America/Lima.
5. Confirmación, identificador y recordatorio.

## Arquitectura propuesta (pendiente de aprobar)

- Sitio con renderizado HTML en servidor o generación estática, responsive y SEO.
- Backend modular para prospectos, disponibilidad, reservas, notificaciones, portafolio y administración.
- PostgreSQL para persistencia; registro de atribución con UTM y consentimiento; evitar almacenar datos sensibles innecesarios.
- Autenticación del panel, verificación de correo, MFA, permisos por rol, auditoría y control de sesión.
- Web/API con validación en servidor, protección CSRF, límites de solicitudes, gestión de secretos, backups y monitoreo.
- Disponibilidad de calendario con transacciones y restricciones únicas para evitar dobles reservas. Confirmaciones por correo y opción de contacto WhatsApp, pendientes de configuración.
- Métricas: visitantes, inicio y finalización del formulario, reuniones, propuestas, oportunidades cerradas, costo por lead y retorno de campañas. No registrar PII en eventos de analytics.

## Fases y criterios de salida

| Fase | Estado | Criterio |
|---|---|---|
| 1 Concepto y auditoría | Realizado | Identidad original y propuesta comercial analizadas |
| 2 Mockups y prototipo | En revisión | Home, landing, diagnóstico, agendamiento, CRM y variantes móviles aprobadas |
| 3 DEV local | Pendiente | Stack aprobado, repositorio reproducible, BD y API, autenticación, CRM y tests |
| 4 QA | Pendiente | Flujo end-to-end, accesibilidad, rendimiento, SEO, seguridad, móvil y doble reserva |
| 5 PRD | Pendiente | Hosting, dominio y TLS, backup, monitoreo, migraciones y rollback |
| 6 Lanzamiento comercial | Pendiente | Analytics y consentimiento, UTM, eventos de conversión, estrategia publicitaria y presupuesto aprobados |

Mantener `main` intacta durante el diseño. Crear `develop` y `qa` al iniciar implementación real; integrar por pull request, validación CI y aprobación.

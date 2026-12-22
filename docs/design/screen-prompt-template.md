# Screen prompt template

**Version**: 1.0.0 | **Date**: 2026-12-22

Every screen of a feature is generated with a prompt that follows this template. The
purpose is that the screen can be reviewed against the specification by someone who
does not write code.

## Template

```text
Diseña la pantalla de <NOMBRE DE LA PANTALLA> de Calzada App, un SaaS de administración
de privadas y edificios departamentales en México. Toda la interfaz en español de México.

Contexto de uso: <QUIÉN USA LA PANTALLA Y PARA QUÉ>.

Sistema de diseño: <FONDO>, <TARJETAS>, <ACCIÓN PRIMARIA>, <TEXTO>, <BORDES>, <ESQUINAS>,
<TIPOGRAFÍA>.

Estructura de la pantalla:
- <BLOQUE PRINCIPAL Y SU CONTENIDO EXACTO>
- <SEGUNDO BLOQUE>
- <PIE, ACCIONES, ESTADOS>

SIN <LO QUE NO DEBE APARECER: barra lateral, gráficos, imágenes decorativas, modo oscuro>.
```

## Rules for the prompt

- The text of the interface is written exactly as it must appear, in Mexican Spanish.
- The content comes from the approved specification, not from imagination.
- The tokens are stated with their colour values, so the screen is generated with the
  tokens of DESIGN.md and not with the defaults of the tool.
- What must not appear is stated explicitly, because the tool adds elements that were
  not asked for.
- One screen per prompt. A screen that holds two flows is two screens.

## The three screens of feature 001

Feature 001, registration of a private development and its structure, produced with
these prompts:

### 1. Alta de nueva privada (desktop, light)

Context: the person who operates the platform registers a private development and
designates its first administrator. It is the first screen of the product, with no
navigation.

Structure: header with the title and a supporting line; a single column form in a
centred white card; section 1 with name, postal code and the address fields; section 2
with the two structure options, each with a title and a description; section 3 with the
email of the first administrator; the primary action at the right; and a soft red
message under the postal code.

### 2. Administración de la privada (desktop, light)

Context: the administrator of Privada del Roble enters the private development and
manages its streets. It is the main screen of the administration area.

Structure: a top bar with the name, the postal code and the active status; a section
header with the name, the address and the secondary action; a tab switch between
Calles and Pisos; the table of streets with the active status and a row menu; a footer
with the count of registered streets and the secondary action; and a recent activity
card with the audit trail.

### 3. Vista móvil del administrador (mobile, dark)

Context: the administrator checks the private development from the phone.

Structure: the header with the name and the word Administration; a card with the postal
code and the address; a card with the delinquency status of the residents, one row per
status with its badge and its count; a full width primary action and a full width
secondary action; and a bottom navigation with four destinations.

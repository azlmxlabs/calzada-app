# Screen prompt template

**Version**: 1.2.0 | **Date**: 2026-12-22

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

La pantalla solicita SOLO: <LISTA EXACTA DE LOS DATOS QUE PIDE>.

NO incluyas: <LO QUE NO DEBE APARECER>.

Estructura de la pantalla:
- <BLOQUE PRINCIPAL Y SU CONTENIDO EXACTO>
- <SEGUNDO BLOQUE>
- <PIE, ACCIONES, ESTADOS>

SIN <LO QUE NO DEBE APARECER: barra lateral, gráficos, imágenes decorativas, modo oscuro>.
```

## Rules for the prompt

- The text of the interface is written exactly as it must appear, in Mexican Spanish.
- The content comes from the approved specification, not from imagination.
- The list of the data that the screen asks for is written explicitly, and so is the
  list of what it must not ask for. A form that asks for more than the specification
  requires is a defect, and the screen is regenerated.
- The tokens are stated with their colour values, so the screen is generated with the
  tokens of DESIGN.md and not with the defaults of the tool.
- What must not appear is stated explicitly, because the tool adds elements that were
  not asked for.
- One screen per prompt. A screen that holds two flows is two screens.

## The four screens of feature 001

Feature 001 is the public landing page, produced with these prompts:

### 1. Encabezado público (desktop, light)

Context: the administrator of a private development or of an apartment building opens
the site for the first time. In the first seconds, without scrolling, they must
understand what Calzada App is and who it serves, and they must find the two actions.

Data requested: nothing. The screen has no field, no form and no checkbox.

Structure: a top bar with the name "Calzada App" and a theme switch that says "Tema
oscuro"; a two-column block with the supporting line "La plataforma para administrar
privadas y edificios departamentales en México", the headline "Administra tu privada
con orden y en un solo lugar", the supporting paragraph, the primary button "Registrar
mi privada" and the secondary button "Iniciar sesión"; on the right, a large container
with the abstract animation, with the button "Pausar el clip" in its lower corner; and
under everything, a thin line with the promise that each person sees only what belongs
to their private development.

The prompt states explicitly that the animation is decoration and that it shows no
screen of the product, no name and no amount of money.

### 2. Encabezado público (mobile, dark)

The same screen, in the dark theme and in a phone, in a single column, with the two
buttons at full width one under the other. The theme switch says "Tema claro", because
that is the action it performs.

### 3. Funciones (desktop, light)

Context: the administrator is deciding whether the product fits their private
development, and wants to see at a glance what it does for them, for the committee of
neighbors and for the residents.

Data requested: nothing.

Structure: the top bar; the section title "Lo que el producto ofrece" with the
supporting line "Una plataforma y tres grupos. Cada persona ve solo lo que le
corresponde."; a highlighted band with the two promises, "Cada persona ve solo lo que
pertenece a su privada." and "Calzada App ofrece más de lo que esta página muestra.";
three cards for "Administrador", "Comité de vecinos" and "Residente", each one with a
title, a short description and its features with a title and an explanation; and a
closing line that says every feature shown is a real capability of the product.

The footer carries only the copyright line and "Hecho en México": the page has no way
to contact the company and no legal pages.

### 4. Cierre público (mobile, dark)

Context: the person already understood the product and reached the end of the page.
They find the two actions again, in the same place and with the same appearance.

Data requested: nothing.

Structure: the top bar with the theme switch that says "Tema claro"; a closing block
with the title "Organiza tu privada desde hoy", the text "Registra tu privada en un
minuto. La persona que la registra queda como su primer administrador." and the two
buttons at full width, one under the other; and a discreet footer with "© 2026 Calzada
App" and "Hecho en México".

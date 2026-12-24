import {
  FileText,
  Flag,
  Hammer,
  Megaphone,
  Receipt,
  Scale,
  ClipboardList,
  TrendingUp,
  Wallet,
  type LucideIcon
} from "lucide-react";

/**
 * The content of the landing page.
 *
 * Every string of the page lives here, in Mexican Spanish, so that the text can be
 * reviewed in one place and so that no component writes text of its own. The shape of
 * these types is the content model of the feature (data-model.md).
 */

export type ActionKind = "primary" | "secondary";
export type FeatureGroupId = "administrator" | "committee" | "resident";

export interface PageMeta {
  title: string;
  description: string;
}

export interface Action {
  label: string;
  kind: ActionKind;
  /**
   * The destination of the action. It is null while the screens of the registration
   * and the sign-in do not exist: the action is pressed and nothing happens, and it
   * never leads to a page that does not exist (FR-023).
   */
  href: string | null;
}

export interface HeaderContent {
  headline: string;
  supportingText: string;
  primaryAction: Action;
  secondaryAction: Action;
}

export interface PromiseContent {
  isolation: string;
  moreThanShown: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FeatureGroup {
  id: FeatureGroupId;
  title: string;
  description: string;
  features: Feature[];
}

export interface ClosingContent {
  statement: string;
  primaryAction: Action;
  secondaryAction: Action;
}

export interface ClipContent {
  alt: string;
  poster: string;
  src: string;
  pauseLabel: string;
  resumeLabel: string;
}

export interface LandingPageContent {
  meta: PageMeta;
  header: HeaderContent;
  promise: PromiseContent;
  groups: FeatureGroup[];
  closing: ClosingContent;
  clip: ClipContent;
}

export const landingContent: LandingPageContent = {
  meta: {
    title: "Calzada App — Administración de privadas y edificios departamentales",
    description:
      "Calzada App reúne en un solo lugar la administración de cuotas, el comité de vecinos y los residentes de cada privada y cada edificio departamental de México."
  },
  header: {
    headline: "Administra tu privada con orden y en un solo lugar",
    supportingText:
      "Calzada App reúne en un solo lugar la administración de cuotas, el comité de vecinos y los residentes de cada privada y cada edificio departamental de México.",
    primaryAction: { label: "Registrar mi privada", kind: "primary", href: "/registro" },
    secondaryAction: { label: "Iniciar sesión", kind: "secondary", href: null }
  },
  promise: {
    isolation:
      "Cada persona ve solo lo que pertenece a su privada, y los datos de una privada nunca se muestran a otra.",
    moreThanShown: "Calzada App ofrece más de lo que esta página muestra."
  },
  groups: [
    {
      id: "administrator",
      title: "Administrador",
      description: "El que administra la privada y lleva el control.",
      features: [
        {
          title: "Cuotas y recibos",
          description: "Emite las cuotas, registra los pagos y entrega el recibo de cada pago.",
          icon: Wallet
        },
        {
          title: "Estado de morosidad",
          description:
            "Consulta quién está al día y quién tiene pagos pendientes, en un solo lugar.",
          icon: TrendingUp
        },
        {
          title: "Reporte mensual",
          description: "Genera el reporte mensual de la privada sin hojas de cálculo.",
          icon: FileText
        }
      ]
    },
    {
      id: "committee",
      title: "Comité de vecinos",
      description: "El que mantiene la convivencia con el administrador.",
      features: [
        {
          title: "Reglamento vecinal",
          description:
            "Mantén el reglamento de la convivencia actualizado y disponible para todos.",
          icon: Scale
        },
        {
          title: "Encuestas",
          description: "Crea encuestas y conoce la opinión de la comunidad.",
          icon: ClipboardList
        },
        {
          title: "Comunicados",
          description: "Publica avisos del comité para los residentes de la privada.",
          icon: Megaphone
        }
      ]
    },
    {
      id: "resident",
      title: "Residente",
      description: "El que vive en la privada y quiere saber en qué estado está.",
      features: [
        {
          title: "Pagos y recibos",
          description: "Consulta tus cuotas, paga y descarga tu recibo.",
          icon: Receipt
        },
        {
          title: "Reportes de proyectos",
          description: "Consulta el avance de los proyectos de tu privada.",
          icon: Hammer
        },
        {
          title: "Inconformidades",
          description: "Reporta una inconformidad y sigue su respuesta.",
          icon: Flag
        }
      ]
    }
  ],
  closing: {
    statement:
      "Registra tu privada en un minuto. La persona que la registra queda como su primer administrador.",
    primaryAction: { label: "Registrar mi privada", kind: "primary", href: "/registro" },
    secondaryAction: { label: "Iniciar sesión", kind: "secondary", href: null }
  },
  clip: {
    alt: "Una animación abstracta donde tarjetas se acomodan en su lugar, una cuota se registra y un estado cambia.",
    poster: "/media/landing-header-poster.png",
    src: "/media/landing-header-clip.mp4",
    pauseLabel: "Pausar el clip",
    resumeLabel: "Reanudar el clip"
  }
};

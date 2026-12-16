import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  siAngular,
  siCss,
  siDocker,
  siFastapi,
  siFirebase,
  siFlutter,
  siGit,
  siGitlab,
  siMongodb,
  siMysql,
  siGoogleappsscript,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siReact,
  siTypescript,
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';
import { ScrollRevealDirective } from './scroll-reveal.directive';

interface Project {
  context: string;
  period: string;
  title: string;
  summary: string;
  contribution: string;
  technologies: string[];
  imagePath?: string;
  imageAlt?: string;
  recognition?: string;
}

interface Experience {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

interface Technology {
  name: string;
  iconPath?: string;
  iconColor?: string;
}

interface SkillGroup {
  label: string;
  skills: Technology[];
}

const technology = (name: string, icon?: SimpleIcon): Technology => ({
  name,
  ...(icon
    ? {
        iconPath: icon.path,
        iconColor: `#${icon.hex}`,
      }
    : {}),
});

@Component({
  selector: 'app-root',
  imports: [ScrollRevealDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly projects: Project[] = [
    {
      context: 'Trabajo de integración curricular',
      period: '2025 — 2026',
      title: 'Gestión de rutas de recolección',
      summary:
        'Prototipo web y móvil para seguir en tiempo real las rutas de recolección, facilitar la gestión administrativa y enviar notificaciones a la ciudadanía.',
      contribution:
        'Desarrollé las interfaces web y móvil e incorporé geolocalización GPS y notificaciones en tiempo real. El proyecto también cuenta con un flujo DevOps para planificar, probar y desplegar.',
      technologies: [
        'Angular',
        'React Native',
        'Geolocalización',
        'Notificaciones en tiempo real',
        'CI/CD',
      ],
      imagePath: 'pipeline-integracion-curricular.jpg',
      imageAlt:
        'Pipeline DevOps del proyecto de titulación, con etapas de código, planificación, build, pruebas, release, despliegue, operación y monitoreo.',
      recognition:
        'Ganador en la categoría Impacto Innovación · IV Convocatoria de Reconocimiento de Trabajos de Titulación e Integración Curricular · UTPL, noviembre de 2026',
    },
    {
      context: 'Vicerrectorado Académico · UTPL',
      period: 'Jul 2025 — Ene 2026',
      title: 'Mentores · gestión académica',
      summary:
        'Plataforma institucional para apoyar procesos de gestión académica y dar seguimiento a información organizada por facultad.',
      contribution:
        'Extendí el frontend y backend, implementé acceso por roles, automaticé informes editables y desarrollé herramientas para el envío de correos y la exportación de registros.',
      technologies: ['Angular', 'Firebase', 'Node.js', 'Google Apps Script'],
    },
    {
      context: 'Parque Científico y Tecnológico · UTPL',
      period: 'Oct 2024 — Ene 2025',
      title: 'BetaBot · aplicación móvil de salud',
      summary:
        'Aplicación móvil de apoyo a la gestión de citas, historias digitales, recordatorios y alertas ante emergencias.',
      contribution:
        'Desarrollé la aplicación en Flutter e integré servicios de Firebase y un chatbot conectado con la API de Gemini.',
      technologies: ['Flutter', 'Firebase', 'Gemini API', 'NLP'],
    },
    {
      context: 'Parque Científico y Tecnológico · UTPL',
      period: 'Oct 2024 — Feb 2025',
      title: 'Gestión vehicular',
      summary:
        'Aplicación multiplataforma para organizar flujos de mantenimiento preventivo y correctivo de vehículos.',
      contribution:
        'Participé en el análisis de requerimientos y la arquitectura; desarrollé la interfaz móvil e integré prácticas de CI/CD y orquestación de APIs.',
      technologies: ['React Native', 'FastAPI', 'Docker', 'GitLab CI/CD', 'WSO2'],
    },
  ];

  protected readonly experience: Experience[] = [
    {
      role: 'Desarrollador Full Stack · Pasantía',
      organization: 'UTPL · Vicerrectorado Académico',
      period: 'Jul 2025 — Ene 2026',
      summary:
        'Mejoras a plataformas académicas, automatización documental y herramientas internas.',
    },
    {
      role: 'Desarrollador Full Stack · Becario',
      organization: 'UTPL · Laboratorio de Innovación e Investigación Docente',
      period: 'Ene 2025 — Jun 2025',
      summary: 'Seguridad de acceso, formularios, navegación y módulos administrativos.',
    },
    {
      role: 'Desarrollador Frontend y Analista de Sistemas',
      organization: 'UTPL · Parque Científico y Tecnológico · Gestión Vehicular',
      period: 'Oct 2024 — Feb 2025',
      summary: 'Análisis de requerimientos, desarrollo móvil e integración y despliegue continuo.',
    },
    {
      role: 'Desarrollador Full Stack',
      organization: 'UTPL · Parque Científico y Tecnológico · BetaBot',
      period: 'Oct 2024 — Ene 2025',
      summary: 'Desarrollo de una aplicación móvil de salud e integración de servicios y chatbot.',
    },
  ];

  protected readonly skillGroups: SkillGroup[] = [
    {
      label: 'Web',
      skills: [
        technology('Angular', siAngular),
        technology('TypeScript', siTypescript),
        technology('JavaScript', siJavascript),
        technology('HTML5', siHtml5),
        technology('CSS', siCss),
      ],
    },
    {
      label: 'Móvil',
      skills: [technology('React Native', siReact), technology('Flutter', siFlutter)],
    },
    {
      label: 'Backend e integración',
      skills: [
        technology('Node.js', siNodedotjs),
        technology('FastAPI', siFastapi),
        technology('APIs REST'),
        technology('Google Apps Script', siGoogleappsscript),
        technology('WSO2'),
      ],
    },
    {
      label: 'Bases de datos',
      skills: [
        technology('MongoDB', siMongodb),
        technology('MySQL', siMysql),
        technology('Cloud Firestore', siFirebase),
        technology('Realtime Database', siFirebase),
      ],
    },
    {
      label: 'Cloud y entrega',
      skills: [
        technology('Firebase Auth', siFirebase),
        technology('Google Cloud', siGooglecloud),
        technology('Docker', siDocker),
        technology('GitLab CI/CD', siGitlab),
        technology('Git', siGit),
        technology('Scrum'),
      ],
    },
  ];
}

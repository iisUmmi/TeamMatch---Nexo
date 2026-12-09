# TeamMatch — Nexo

Plataforma web para la formación automática y equilibrada de equipos de trabajo en entornos universitarios mediante un motor de emparejamiento heurístico multicriterio.

**Demo en vivo (GitHub Pages):** [https://iisummi.github.io/TeamMatch---Nexo/](https://iisummi.github.io/TeamMatch---Nexo/)

---

## Propuesta de Valor

Nexo reemplaza la conformación informal de grupos (por amistad, azar u orden de lista) por un proceso objetivo y verificable que equilibra habilidades técnicas, roles, nivel de experiencia y disponibilidad horaria en segundos.

## Modelo Matemático de Compatibilidad

El motor evalúa cada equipo candidato $T$ mediante una función objetivo ponderada (escala 0–100):

$$\text{Score}(T) = 0.30 \cdot C + 0.20 \cdot R + 0.20 \cdot E + 0.15 \cdot D + 0.15 \cdot A$$

| Variable | Criterio | Peso por defecto | Descripción |
| :--- | :--- | :---: | :--- |
| **$C$** | Cobertura de Habilidades | 30% | Proporción de habilidades requeridas cubiertas con nivel mínimo. |
| **$R$** | Cobertura de Roles | 20% | Presencia de los roles solicitados (Líder, Backend, Frontend, QA, etc.). |
| **$E$** | Afinidad de Experiencia | 20% | Cercanía del nivel promedio del equipo al nivel objetivo del curso. |
| **$D$** | Diversidad de Perfiles | 15% | Heterogeneidad de niveles y especialidades entre integrantes. |
| **$A$** | Disponibilidad Compartida | 15% | Bloques horarios semanales en común para reuniones de equipo. |

---

## Estructura del Proyecto

```text
TeamMatch/
├── assets/
│   ├── icons/          # Íconos gráficos de la interfaz
│   └── images/         # Recursos visuales
├── css/
│   └── style.css       # Hoja de estilos modular y responsiva
├── docs/
│   └── README.md       # Documentación técnica del proyecto
├── js/
│   └── main.js         # Lógica de perfiles, validación de pesos y motor heurístico
├── pages/
│   ├── index.html      # Landing page y selector de rol
│   ├── perfil.html     # Registro de perfil del estudiante (4 pestañas)
│   ├── proyectos.html  # Configuración docente de reglas y ponderación
│   └── analisis.html   # Panel de resultados, brechas y ajuste manual
├── index.html          # Redirección automática hacia pages/index.html
└── .gitignore          # Exclusiones del control de versiones
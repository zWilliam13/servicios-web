import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "CambiarEsta123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.usuarioAdministrador.upsert({
    where: { email },
    update: {},
    create: {
      nombre: "Administrador",
      email,
      passwordHash,
    },
  });

  console.log(`Usuario administrador listo: ${email} (cambia la contraseña luego de tu primer ingreso)`);
}

async function seedServicios() {
  const servicios = [
    {
      slug: "pagina-web-informativa",
      nombre: "Página web informativa",
      descripcion:
        "Un sitio simple donde tu negocio puede mostrar quién es, qué ofrece y cómo contactarlo.",
      problemaResuelve:
        "No tener presencia en internet, o depender solo de redes sociales para que te encuentren.",
      incluye: [
        "Página de inicio",
        "Sección de servicios o productos",
        "Información de contacto",
        "Diseño adaptable a celulares",
      ],
      precioReferencial: "Desde S/ 450",
      ordenVisual: 1,
    },
    {
      slug: "landing-page",
      nombre: "Landing page",
      descripcion:
        "Una sola página enfocada en un objetivo concreto: vender un producto, captar interesados o promocionar un evento.",
      problemaResuelve:
        "Necesitas comunicar una oferta puntual sin construir un sitio completo.",
      incluye: [
        "Diseño enfocado en conversión",
        "Formulario o botón de contacto",
        "Textos claros y directos",
        "Diseño adaptable a celulares",
      ],
      precioReferencial: "Desde S/ 350",
      ordenVisual: 2,
    },
    {
      slug: "catalogo-productos",
      nombre: "Catálogo de productos o servicios",
      descripcion:
        "Una vitrina digital ordenada para que tus clientes vean lo que ofreces sin tener que escribirte para preguntar precios uno por uno.",
      problemaResuelve:
        "Enviar catálogos por WhatsApp como imágenes sueltas o PDFs desordenados.",
      incluye: [
        "Listado de productos o servicios con fotos",
        "Categorías u organización simple",
        "Búsqueda básica",
        "Botón de consulta por WhatsApp",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 3,
    },
    {
      slug: "tienda-virtual-basica",
      nombre: "Tienda virtual básica",
      descripcion:
        "Una tienda simple para vender en línea, con carrito de compras y notificación de pedidos.",
      problemaResuelve:
        "Recibir pedidos por WhatsApp o redes sociales de forma desordenada, sin control de stock ni historial.",
      incluye: [
        "Catálogo de productos",
        "Carrito de compras",
        "Notificación de pedidos por correo o WhatsApp",
        "Panel simple para administrar productos",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 4,
    },
    {
      slug: "formularios-registros",
      nombre: "Formularios y registros",
      descripcion:
        "Formularios a la medida para recibir solicitudes, reservas o inscripciones directamente en tu sistema.",
      problemaResuelve:
        "Juntar información de clientes por distintos medios (papel, WhatsApp, llamadas) sin un registro centralizado.",
      incluye: [
        "Formulario adaptado a lo que necesitas registrar",
        "Guardado ordenado de cada solicitud",
        "Notificación cuando llega una nueva",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 5,
    },
    {
      slug: "integracion-whatsapp",
      nombre: "Integración con WhatsApp",
      descripcion:
        "Botones y flujos que llevan a tus visitantes directo a una conversación de WhatsApp con el mensaje ya preparado.",
      problemaResuelve:
        "Que un cliente interesado no sepa cómo contactarte rápido, o tenga que buscar tu número.",
      incluye: [
        "Botón de WhatsApp en tu web",
        "Mensaje prellenado según la sección",
        "Configuración de tu número desde el panel",
      ],
      precioReferencial: "Desde S/ 150",
      ordenVisual: 6,
    },
    {
      slug: "automatizacion-correos",
      nombre: "Automatización de correos",
      descripcion:
        "Correos que se envían solos cuando pasa algo puntual: llega un pedido, se registra un cliente, se agenda una cita.",
      problemaResuelve:
        "Tener que escribir manualmente el mismo correo cada vez que ocurre algo repetitivo en tu negocio.",
      incluye: [
        "Definición de qué evento dispara el correo",
        "Plantilla de correo a tu medida",
        "Configuración del envío",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 7,
    },
    {
      slug: "automatizacion-hojas-calculo",
      nombre: "Automatización con Google Sheets o Excel",
      descripcion:
        "Conectamos tu web o sistema con una hoja de cálculo para que la información se registre sola, sin copiar y pegar.",
      problemaResuelve:
        "Pasar datos manualmente de un formulario o sistema hacia Excel o Google Sheets todos los días.",
      incluye: [
        "Conexión entre tu formulario/sistema y la hoja",
        "Formato ordenado de los datos",
        "Actualización automática",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 8,
    },
    {
      slug: "panel-administrativo-basico",
      nombre: "Panel administrativo básico",
      descripcion:
        "Un panel privado y sencillo para que tú (o tu equipo) administren la información de su negocio sin depender de nosotros para cada cambio.",
      problemaResuelve:
        "Necesitar escribirnos cada vez que quieres cambiar un precio, agregar un producto o revisar una solicitud.",
      incluye: [
        "Inicio de sesión seguro",
        "Gestión de la información que definamos juntos",
        "Acceso desde cualquier navegador",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 9,
    },
    {
      slug: "mantenimiento-mejoras",
      nombre: "Mantenimiento y mejoras",
      descripcion:
        "Si ya tienes una página o sistema, podemos revisarlo, corregir problemas y proponer mejoras progresivas.",
      problemaResuelve:
        "Tener una web que quedó abandonada, con errores, o que ya no refleja cómo trabaja tu negocio hoy.",
      incluye: [
        "Revisión del estado actual",
        "Corrección de errores puntuales",
        "Mejoras acordadas contigo antes de aplicarlas",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 10,
    },
  ];

  for (const servicio of servicios) {
    await prisma.servicio.upsert({
      where: { slug: servicio.slug },
      update: servicio,
      create: servicio,
    });
  }

  console.log(`Servicios sembrados: ${servicios.length}`);
}

async function seedPaquetes() {
  const paquetes = [
    {
      slug: "esencial",
      nombre: "Esencial",
      dirigidoA: "Profesionales y pequeños negocios que necesitan presencia en internet.",
      descripcion:
        "Una web simple y clara para que te encuentren, sepan qué ofreces y puedan contactarte.",
      incluye: [
        "Página de inicio",
        "Sección de servicios",
        "Información de contacto",
        "Botón de WhatsApp",
        "Diseño adaptable a celulares",
        "Formulario de contacto",
      ],
      precioReferencial: "Desde S/ 450",
      ordenVisual: 1,
    },
    {
      slug: "negocio",
      nombre: "Negocio",
      dirigidoA: "Empresas que necesitan mostrar más información y captar clientes.",
      descripcion:
        "Más secciones, catálogo y formularios pensados para captar y ordenar solicitudes de clientes.",
      incluye: [
        "Varias secciones",
        "Catálogo básico",
        "Formularios personalizados",
        "Integración con WhatsApp",
        "Configuración básica de SEO",
        "Estadísticas de visitas",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 2,
    },
    {
      slug: "automatizacion",
      nombre: "Automatización",
      dirigidoA: "Negocios que desean reducir tareas manuales.",
      descripcion:
        "Para cuando ya no basta con una web y necesitas que parte del trabajo repetitivo se resuelva solo.",
      incluye: [
        "Formularios de registro",
        "Envío automático de correos",
        "Integración con hojas de cálculo",
        "Panel de consulta",
        "Gestión básica de solicitudes",
        "Automatización de procesos simples",
      ],
      precioReferencial: "Cotización según alcance",
      ordenVisual: 3,
    },
  ];

  for (const paquete of paquetes) {
    await prisma.paquete.upsert({
      where: { slug: paquete.slug },
      update: paquete,
      create: paquete,
    });
  }

  console.log(`Paquetes sembrados: ${paquetes.length}`);
}

async function seedFaqs() {
  const faqs = [
    {
      pregunta: "¿Cuánto demora una página web?",
      respuesta:
        "Depende del alcance. Una web simple puede estar lista en 1 a 2 semanas; un proyecto con más funciones o automatización toma más tiempo. Te damos un estimado concreto después de entender tu necesidad.",
      ordenVisual: 1,
    },
    {
      pregunta: "¿Cuánto cuesta desarrollar una página?",
      respuesta:
        "Tenemos paquetes referenciales, pero el precio final depende del alcance, las funcionalidades y el nivel de personalización del proyecto. Te enviamos una cotización clara antes de empezar.",
      ordenVisual: 2,
    },
    {
      pregunta: "¿Qué información debo entregar?",
      respuesta:
        "Lo básico: qué hace tu negocio, qué quieres lograr con la web, textos e imágenes si ya los tienes. Si no los tienes, te ayudamos a organizarlos.",
      ordenVisual: 3,
    },
    {
      pregunta: "¿La página funcionará en celulares?",
      respuesta: "Sí, todas nuestras páginas se adaptan a celulares, tablets y computadoras.",
      ordenVisual: 4,
    },
    {
      pregunta: "¿Incluyen dominio y hosting?",
      respuesta:
        "Podemos ayudarte a conseguirlos y configurarlos, pero el costo de dominio y hosting normalmente lo asume el cliente directamente con el proveedor, para que la cuenta quede a tu nombre.",
      ordenVisual: 5,
    },
    {
      pregunta: "¿Pueden mejorar mi página actual?",
      respuesta:
        "Sí. Revisamos cómo está construida hoy y te decimos honestamente qué se puede mejorar y qué tan viable es hacerlo sobre lo que ya existe.",
      ordenVisual: 6,
    },
    {
      pregunta: "¿Pueden automatizar tareas de mi negocio?",
      respuesta:
        "Sí, para procesos repetitivos como registrar datos, enviar correos o actualizar hojas de cálculo. Primero entendemos tu proceso actual antes de proponer algo.",
      ordenVisual: 7,
    },
    {
      pregunta: "¿Qué ocurre si necesito nuevas funciones más adelante?",
      respuesta:
        "Diseñamos los proyectos para poder crecer. Podemos conversar sobre nuevas funciones cuando las necesites, sin tener que rehacer todo desde cero.",
      ordenVisual: 8,
    },
    {
      pregunta: "¿Ofrecen mantenimiento?",
      respuesta:
        "Sí, tanto puntual (corregir algo específico) como continuo, según lo que tu negocio necesite.",
      ordenVisual: 9,
    },
    {
      pregunta: "¿Cómo se realizan los pagos?",
      respuesta:
        "Lo conversamos según el proyecto, normalmente con un adelanto para iniciar y el resto al entregar. Te lo dejamos claro por escrito antes de empezar.",
      ordenVisual: 10,
    },
  ];

  for (const faq of faqs) {
    const existing = await prisma.preguntaFrecuente.findFirst({
      where: { pregunta: faq.pregunta },
    });
    if (existing) {
      await prisma.preguntaFrecuente.update({ where: { id: existing.id }, data: faq });
    } else {
      await prisma.preguntaFrecuente.create({ data: faq });
    }
  }

  console.log(`Preguntas frecuentes sembradas: ${faqs.length}`);
}

async function seedPortafolio() {
  const proyectos = [
    {
      slug: "panel-seguimiento-solicitudes-demo",
      nombre: "Panel de seguimiento de solicitudes (proyecto interno)",
      tipoSolucion: "Panel administrativo + automatización de formularios",
      problemaIdentificado:
        "Un equipo pequeño recibía solicitudes por WhatsApp y las perdía de vista al no tener un lugar centralizado para darles seguimiento.",
      solucionDesarrollada:
        "Un formulario de solicitud conectado a un panel donde se puede ver el estado de cada solicitud, agregar notas y filtrar por fecha.",
      tecnologias: ["Next.js", "TypeScript", "PostgreSQL"],
      capturas: [],
      estadoProyecto: "DEMO_INTERNO" as const,
      ordenVisual: 1,
    },
    {
      slug: "catalogo-digital-demo",
      nombre: "Catálogo digital de ejemplo (proyecto demo)",
      tipoSolucion: "Catálogo de productos con botón de WhatsApp",
      problemaIdentificado:
        "Proyecto de ejemplo para mostrar cómo se ve un catálogo digital simple, pensado para negocios que hoy envían fotos de productos por WhatsApp.",
      solucionDesarrollada:
        "Catálogo con categorías simples, ficha de producto y botón directo a WhatsApp con el producto ya mencionado en el mensaje.",
      tecnologias: ["Next.js", "TypeScript", "Tailwind CSS"],
      capturas: [],
      estadoProyecto: "DEMO_INTERNO" as const,
      ordenVisual: 2,
    },
  ];

  for (const proyecto of proyectos) {
    await prisma.proyectoPortafolio.upsert({
      where: { slug: proyecto.slug },
      update: proyecto,
      create: proyecto,
    });
  }

  console.log(`Proyectos de portafolio sembrados: ${proyectos.length}`);
}

async function seedConfiguracion() {
  const configuraciones = [
    {
      clave: "whatsapp_numero",
      valor: "51938132492",
      descripcion: "Número de WhatsApp (con código de país, sin '+' ni espacios) para el botón de contacto.",
    },
    {
      clave: "correo_contacto",
      valor: "contacto@example.com",
      descripcion: "Correo de contacto mostrado públicamente en el sitio.",
    },
    {
      clave: "correo_notificaciones",
      valor: "contacto@example.com",
      descripcion: "Correo interno que recibe la notificación de cada nueva solicitud de cotización.",
    },
  ];

  for (const config of configuraciones) {
    await prisma.configuracionSitio.upsert({
      where: { clave: config.clave },
      update: {},
      create: config,
    });
  }

  console.log(`Configuración del sitio sembrada: ${configuraciones.length} claves`);
}

async function main() {
  await seedAdmin();
  await seedServicios();
  await seedPaquetes();
  await seedFaqs();
  await seedPortafolio();
  await seedConfiguracion();
}

main()
  .catch((error) => {
    console.error("Error al sembrar datos:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

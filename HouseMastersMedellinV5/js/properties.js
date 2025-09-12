// properties.js - Base de Datos de Propiedades Inmobiliarias

// ===========================================
// CONFIGURACIÓN Y CONSTANTES
// ===========================================

const TIPOS_PROPIEDAD = {
    APARTAMENTO: 'Apartamento',
    CASA: 'Casa',
    LOCAL: 'Local',
    BODEGA: 'Bodega',
    LOTE: 'Lote',
    APARTAESTUDIO: 'Apartaestudio',
    FINCA: 'Finca'
};

const TIPOS_TRANSACCION = {
    VENTA: 'Venta',
    ARRIENDO: 'Arriendo'
};

const ESTADOS_PROPIEDAD = {
    DISPONIBLE: 'Disponible',
    NO_DISPONIBLE: 'No Disponible'
};

// ===========================================
// BASE DE DATOS DE PROPIEDADES
// ===========================================

const PROPIEDADES_DB = [
    // APARTAMENTOS EN VENTA
    {
        id: "APT001",
        titulo: "Apartamento de lujo en Belen",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Belen",
            direccion: "Carrera 84B #9-67"
        },
        precio: 450000000,
        tipo: TIPOS_PROPIEDAD.APARTAMENTO,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 6,
        area: 85,
        año: 2020,
        descripcion: "Apartamento moderno con vista panorámica a la ciudad, acabados de primera calidad, cocina integral con isla, walk-in closet en habitación principal.",
        habitaciones: 3,
        baños: 2,
        parqueadero: true,
        administracion: 280000,
        caracteristicasAdicionales: [
            "Vista panorámica",
            "Piscina infinity",
            "Gimnasio",
            "Seguridad 24h",
            "Portería",
            "Salón social",
            "BBQ",
            "Zona verde",
            "Ascensor"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: "APT002",
        titulo: "Apartamento familiar en Laureles",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Laureles",
            direccion: "Circular 73 #45-80"
        },
        precio: 320000000,
        tipo: TIPOS_PROPIEDAD.APARTAMENTO,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 78,
        año: 2018,
        descripcion: "Apartamento familiar en excelente ubicación, cerca de colegios y universidades, acabados modernos, amplio balcón con vista a la ciudad.",
        habitaciones: 3,
        baños: 2,
        parqueadero: true,
        administracion: 190000,
        caracteristicasAdicionales: [
            "Balcón amplio",
            "Cerca de universidades",
            "Transporte público",
            "Zona comercial",
            "Seguridad",
            "Ascensor",
            "Cuarto útil"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: "APT003",
        titulo: "Apartamento moderno en Envigado",
        ubicacion: {
            ciudad: "Envigado",
            sector: "Centro",
            direccion: "Carrera 48 #37 Sur-15"
        },
        precio: 280000000,
        tipo: TIPOS_PROPIEDAD.APARTAMENTO,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 65,
        año: 2019,
        descripcion: "Apartamento completamente remodelado, cocina americana, habitación principal con baño privado, excelente iluminación natural.",
        habitaciones: 2,
        baños: 2,
        parqueadero: true,
        administracion: 160000,
        caracteristicasAdicionales: [
            "Cocina americana",
            "Iluminación natural",
            "Remodelado",
            "Cerca del parque",
            "Seguridad",
            "Portería"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },

    // APARTAMENTOS EN ARRIENDO
    {
        id: "APT004",
        titulo: "Apartamento en arriendo - Sabaneta",
        ubicacion: {
            ciudad: "Sabaneta",
            sector: "Centro",
            direccion: "Carrera 45 #70 Sur-25"
        },
        precio: 1800000,
        tipo: TIPOS_PROPIEDAD.APARTAMENTO,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 55,
        año: 2016,
        descripcion: "Apartamento cómodo y funcional, ideal para parejas o familias pequeñas, cerca del metro y centros comerciales.",
        habitaciones: 2,
        baños: 1,
        parqueadero: false,
        administracion: 110000,
        caracteristicasAdicionales: [
            "Cerca del metro",
            "Centros comerciales",
            "Transporte público",
            "Zona tranquila",
            "Seguridad"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: "APT005",
        titulo: "Apartamento premium en Belén",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Belén",
            direccion: "Carrera 76 #30-40"
        },
        precio: 2200000,
        tipo: TIPOS_PROPIEDAD.APARTAMENTO,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 70,
        año: 2021,
        descripcion: "Apartamento nuevo con acabados modernos, aire acondicionado, cocina integral con electrodomésticos incluidos.",
        habitaciones: 3,
        baños: 2,
        parqueadero: true,
        administracion: 150000,
        caracteristicasAdicionales: [
            "Aire acondicionado",
            "Electrodomésticos incluidos",
            "Apartamento nuevo",
            "Gimnasio",
            "Salón comunal",
            "Terraza"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },

    // CASAS EN VENTA
    {
        id: "CAS001",
        titulo: "Casa familiar en Buenos Aires",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Buenos Aires",
            direccion: "Calle 106 #45-20"
        },
        precio: 380000000,
        tipo: TIPOS_PROPIEDAD.CASA,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 120,
        año: 2010,
        descripcion: "Casa de dos plantas con patio amplio, ideal para familias, zona tranquila y segura, cerca de colegios y parques.",
        habitaciones: 4,
        baños: 3,
        parqueadero: true,
        administracion: 0,
        caracteristicasAdicionales: [
            "Patio amplio",
            "Dos plantas",
            "Zona tranquila",
            "Cerca de colegios",
            "Parques cercanos",
            "Zona de lavandería",
            "Balcón"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: "CAS002",
        titulo: "Casa moderna en La Estrella",
        ubicacion: {
            ciudad: "La Estrella",
            sector: "Centro",
            direccion: "Carrera 52 #80 Sur-15"
        },
        precio: 520000000,
        tipo: TIPOS_PROPIEDAD.CASA,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 150,
        año: 2017,
        descripcion: "Casa moderna con diseño contemporáneo, acabados de lujo, jardín privado, estudio independiente, perfecta para familias grandes.",
        habitaciones: 5,
        baños: 4,
        parqueadero: true,
        administracion: 0,
        caracteristicasAdicionales: [
            "Diseño contemporáneo",
            "Jardín privado",
            "Estudio independiente",
            "Acabados de lujo",
            "Zona BBQ",
            "Cuarto de servicio",
            "Garaje doble"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },

    // CASAS EN ARRIENDO
    {
        id: "CAS003",
        titulo: "Casa en arriendo - Itagüí",
        ubicacion: {
            ciudad: "Itagüí",
            sector: "Centro",
            direccion: "Calle 77 #50A-30"
        },
        precio: 3500000,
        tipo: TIPOS_PROPIEDAD.CASA,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 100,
        año: 2014,
        descripcion: "Casa familiar con patio, perfecta para mascotas, zona comercial cerca, excelente conectividad con transporte público.",
        habitaciones: 3,
        baños: 2,
        parqueadero: true,
        administracion: 0,
        caracteristicasAdicionales: [
            "Patio para mascotas",
            "Zona comercial cerca",
            "Transporte público",
            "Zona de lavandería",
            "Portón automático"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },

    // APARTAESTUDIOS
    {
        id: "APE001",
        titulo: "Apartaestudio en Universidad",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Universidad",
            direccion: "Carrera 65 #30-15"
        },
        precio: 1200000,
        tipo: TIPOS_PROPIEDAD.APARTAESTUDIO,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 28,
        año: 2018,
        descripcion: "Apartaestudio funcional, perfecto para estudiantes o profesionales jóvenes, amoblado, cerca de universidades.",
        habitaciones: 1,
        baños: 1,
        parqueadero: false,
        administracion: 80000,
        caracteristicasAdicionales: [
            "Amoblado",
            "Cerca de universidades",
            "Internet incluido",
            "Servicios incluidos",
            "Seguridad"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: "APE002",
        titulo: "Apartaestudio moderno en Estadio",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Estadio",
            direccion: "Carrera 70 #48-25"
        },
        precio: 1500000,
        tipo: TIPOS_PROPIEDAD.APARTAESTUDIO,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 35,
        año: 2020,
        descripcion: "Apartaestudio con excelente distribución, balcón privado, acabados modernos, ideal para profesionales.",
        habitaciones: 1,
        baños: 1,
        parqueadero: false,
        administracion: 95000,
        caracteristicasAdicionales: [
            "Balcón privado",
            "Acabados modernos",
            "Aire acondicionado",
            "Cocina integral",
            "Gimnasio edificio"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },

    // LOCALES COMERCIALES
    {
        id: "LOC001",
        titulo: "Local comercial en Centro",
        ubicacion: {
            ciudad: "Medellín",
            sector: "Centro",
            direccion: "Carrera 50 #52-30"
        },
        precio: 1800000,
        tipo: TIPOS_PROPIEDAD.LOCAL,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 45,
        año: 2010,
        descripcion: "Local comercial en zona de alto flujo peatonal, ideal para cualquier tipo de negocio, vitrina amplia hacia la calle principal.",
        habitaciones: 0,
        baños: 1,
        parqueadero: false,
        administracion: 120000,
        caracteristicasAdicionales: [
            "Alto flujo peatonal",
            "Vitrina amplia",
            "Zona comercial",
            "Cerca del metro",
            "Transporte público",
            "Conexiones eléctricas"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: "LOC002",
        titulo: "Local esquinero en Envigado",
        ubicacion: {
            ciudad: "Envigado",
            sector: "Centro",
            direccion: "Carrera 43 #38 Sur-01"
        },
        precio: 2500000,
        tipo: TIPOS_PROPIEDAD.LOCAL,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 60,
        año: 2015,
        descripcion: "Local esquinero con doble vitrina, excelente para restaurante o tienda, zona residencial y comercial consolidada.",
        habitaciones: 0,
        baños: 2,
        parqueadero: false,
        administracion: 150000,
        caracteristicasAdicionales: [
            "Local esquinero",
            "Doble vitrina",
            "Zona consolidada",
            "Ideal para restaurante",
            "Buena ventilación",
            "Acceso fácil"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },

    // BODEGAS
    {
        id: "BOD001",
        titulo: "Bodega industrial en Itagüí",
        ubicacion: {
            ciudad: "Itagüí",
            sector: "Zona Industrial",
            direccion: "Carrera 52 #76 Sur-100"
        },
        precio: 4500000,
        tipo: TIPOS_PROPIEDAD.BODEGA,
        transaccion: TIPOS_TRANSACCION.ARRIENDO,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 2,
        area: 200,
        año: 2012,
        descripcion: "Bodega con muelle de carga, techo alto, ideal para almacenamiento o distribución, zona industrial consolidada.",
        habitaciones: 0,
        baños: 2,
        parqueadero: true,
        administracion: 200000,
        caracteristicasAdicionales: [
            "Muelle de carga",
            "Techo alto",
            "Zona industrial",
            "Fácil acceso",
            "Seguridad",
            "Montacargas",
            "Oficina incluida"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },

    // LOTES
    {
        id: "LOT001",
        titulo: "Lote residencial en Caldas",
        ubicacion: {
            ciudad: "Caldas",
            sector: "La Macarena",
            direccion: "Vereda La Macarena Lote 15"
        },
        precio: 180000000,
        tipo: TIPOS_PROPIEDAD.LOTE,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 3,
        area: 500,
        año: 2023,
        descripcion: "Lote plano con servicios públicos disponibles, excelente para construcción de casa campestre, zona tranquila con aire puro.",
        habitaciones: 0,
        baños: 0,
        parqueadero: false,
        administracion: 0,
        caracteristicasAdicionales: [
            "Lote plano",
            "Servicios públicos disponibles",
            "Zona tranquila",
            "Aire puro",
            "Fácil acceso",
            "Documentos al día",
            "Vista panorámica"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: "LOT002",
        titulo: "Lote comercial en autopista",
        ubicacion: {
            ciudad: "Sabaneta",
            sector: "Autopista Sur",
            direccion: "Autopista Sur Km 15"
        },
        precio: 350000000,
        tipo: TIPOS_PROPIEDAD.LOTE,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.NO_DISPONIBLE,
        estrato: 4,
        area: 800,
        año: 2023,
        descripcion: "Lote comercial sobre autopista principal, ideal para centro comercial o complejo empresarial, alta valorización.",
        habitaciones: 0,
        baños: 0,
        parqueadero: false,
        administracion: 0,
        caracteristicasAdicionales: [
            "Sobre autopista principal",
            "Uso comercial",
            "Alta valorización",
            "Fácil acceso",
            "Servicios públicos",
            "Documentos al día"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: "FIN001",
        titulo: "Finca en venta - Rionegro",
        ubicacion: {
            ciudad: "Rionegro",
            sector: "Autopista Sur",
            direccion: "Autopista Sur Km 15"
        },
        precio: 350000000,
        tipo: TIPOS_PROPIEDAD.FINCA,
        transaccion: TIPOS_TRANSACCION.VENTA,
        estado: ESTADOS_PROPIEDAD.DISPONIBLE,
        estrato: 4,
        area: 800,
        año: 2023,
        descripcion: "Finca campestre sobre autopista principal, ideal para centro comercial o complejo empresarial, alta valorización.",
        habitaciones: 5,
        baños: 4,
        parqueadero: true,
        administracion: 0,
        caracteristicasAdicionales: [
            "Sobre autopista principal",
            "Uso comercial",
            "Alta valorización",
            "Fácil acceso",
            "Servicios públicos",
            "Documentos al día"
        ],
        imagenes: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    }
];

// ===========================================
// CLASE GESTORA DE LA BASE DE DATOS
// ===========================================

class PropiedadesDatabase {
    constructor() {
        this.propiedades = [...PROPIEDADES_DB];
        this.lastId = this.propiedades.length;
    }

    // =====================================
    // MÉTODOS DE CONSULTA (READ)
    // =====================================

    // Obtener todas las propiedades
    obtenerTodas() {
        return this.propiedades;
    }

    // Obtener propiedad por ID
    obtenerPorId(id) {
        return this.propiedades.find(p => p.id === id);
    }

    // Obtener propiedades por tipo
    obtenerPorTipo(tipo) {
        return this.propiedades.filter(p => p.tipo === tipo);
    }

    // Obtener propiedades por transacción
    obtenerPorTransaccion(transaccion) {
        return this.propiedades.filter(p => p.transaccion === transaccion);
    }

    // Obtener propiedades por ciudad
    obtenerPorCiudad(ciudad) {
        return this.propiedades.filter(p => p.ubicacion.ciudad === ciudad);
    }

    // Obtener propiedades por sector
    obtenerPorSector(ciudad, sector) {
        return this.propiedades.filter(p =>
            p.ubicacion.ciudad === ciudad && p.ubicacion.sector === sector
        );
    }

    // Obtener propiedades disponibles
    obtenerDisponibles() {
        return this.propiedades.filter(p => p.estado === ESTADOS_PROPIEDAD.DISPONIBLE);
    }

    // Obtener propiedades por rango de precio
    obtenerPorRangoPrecio(min, max) {
        return this.propiedades.filter(p => p.precio >= min && p.precio <= max);
    }

    // Filtrado avanzado
    filtrar(criterios = {}) {
        return this.propiedades.filter(propiedad => {
            // Filtros básicos
            if (criterios.tipo && propiedad.tipo !== criterios.tipo) return false;
            if (criterios.transaccion && propiedad.transaccion !== criterios.transaccion) return false;
            if (criterios.estado && propiedad.estado !== criterios.estado) return false;

            // Filtros de ubicación
            if (criterios.ciudad && propiedad.ubicacion.ciudad !== criterios.ciudad) return false;
            if (criterios.sector && propiedad.ubicacion.sector !== criterios.sector) return false;

            // Filtros de precio
            if (criterios.precioMin && propiedad.precio < criterios.precioMin) return false;
            if (criterios.precioMax && propiedad.precio > criterios.precioMax) return false;

            // Filtros de características
            if (criterios.habitacionesMin && propiedad.habitaciones < criterios.habitacionesMin) return false;
            if (criterios.habitacionesMax && propiedad.habitaciones > criterios.habitacionesMax) return false;
            if (criterios.bañosMin && propiedad.baños < criterios.bañosMin) return false;
            if (criterios.areaMin && propiedad.area < criterios.areaMin) return false;
            if (criterios.areaMax && propiedad.area > criterios.areaMax) return false;
            if (criterios.estrato && propiedad.estrato !== criterios.estrato) return false;
            if (criterios.añoMin && propiedad.año < criterios.añoMin) return false;
            if (criterios.parqueadero !== undefined && propiedad.parqueadero !== criterios.parqueadero) return false;

            // Filtro de características adicionales
            if (criterios.caracteristicas && criterios.caracteristicas.length > 0) {
                const tieneCaracteristicas = criterios.caracteristicas.every(caracteristica =>
                    propiedad.caracteristicasAdicionales.some(c =>
                        c.toLowerCase().includes(caracteristica.toLowerCase())
                    )
                );
                if (!tieneCaracteristicas) return false;
            }

            return true;
        });
    }

    // Búsqueda por texto
    buscar(texto) {
        const termino = texto.toLowerCase();
        return this.propiedades.filter(p =>
            p.titulo.toLowerCase().includes(termino) ||
            p.descripcion.toLowerCase().includes(termino) ||
            p.ubicacion.ciudad.toLowerCase().includes(termino) ||
            p.ubicacion.sector.toLowerCase().includes(termino) ||
            p.caracteristicasAdicionales.some(c => c.toLowerCase().includes(termino))
        );
    }

    // =====================================
    // MÉTODOS DE MODIFICACIÓN (CREATE, UPDATE, DELETE)
    // =====================================

    // Agregar nueva propiedad
    agregar(propiedadData) {
        const nuevaPropiedad = {
            id: propiedadData.id || `PROP${String(++this.lastId).padStart(3, '0')}`,
            ...propiedadData,
            caracteristicasAdicionales: propiedadData.caracteristicasAdicionales || [],
            imagenes: propiedadData.imagenes || []
        };

        this.propiedades.push(nuevaPropiedad);
        return nuevaPropiedad;
    }

    // Actualizar propiedad existente
    actualizar(id, datosActualizados) {
        const index = this.propiedades.findIndex(p => p.id === id);
        if (index !== -1) {
            this.propiedades[index] = { ...this.propiedades[index], ...datosActualizados };
            return this.propiedades[index];
        }
        return null;
    }

    // Eliminar propiedad
    eliminar(id) {
        const index = this.propiedades.findIndex(p => p.id === id);
        if (index !== -1) {
            return this.propiedades.splice(index, 1)[0];
        }
        return null;
    }

    // Cambiar estado de propiedad
    cambiarEstado(id, nuevoEstado) {
        const propiedad = this.obtenerPorId(id);
        if (propiedad && Object.values(ESTADOS_PROPIEDAD).includes(nuevoEstado)) {
            propiedad.estado = nuevoEstado;
            return propiedad;
        }
        return null;
    }

    // =====================================
    // MÉTODOS DE ESTADÍSTICAS Y ANÁLISIS
    // =====================================

    // Obtener estadísticas generales
    obtenerEstadisticas() {
        const total = this.propiedades.length;
        const disponibles = this.propiedades.filter(p => p.estado === ESTADOS_PROPIEDAD.DISPONIBLE).length;

        const porTipo = {};
        Object.values(TIPOS_PROPIEDAD).forEach(tipo => {
            porTipo[tipo] = this.propiedades.filter(p => p.tipo === tipo).length;
        });

        const porTransaccion = {};
        Object.values(TIPOS_TRANSACCION).forEach(transaccion => {
            porTransaccion[transaccion] = this.propiedades.filter(p => p.transaccion === transaccion).length;
        });

        const porCiudad = {};
        this.propiedades.forEach(p => {
            porCiudad[p.ubicacion.ciudad] = (porCiudad[p.ubicacion.ciudad] || 0) + 1;
        });

        return {
            total,
            disponibles,
            noDisponibles: total - disponibles,
            porTipo,
            porTransaccion,
            porCiudad
        };
    }

    // Obtener rangos de precios
    obtenerRangosPrecios() {
        const precios = this.propiedades.map(p => p.precio);
        return {
            minimo: Math.min(...precios),
            maximo: Math.max(...precios),
            promedio: Math.round(precios.reduce((a, b) => a + b, 0) / precios.length),
            mediana: this.calcularMediana(precios.sort((a, b) => a - b))
        };
    }

    calcularMediana(arr) {
        const mid = Math.floor(arr.length / 2);
        return arr.length % 2 !== 0 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
    }

    // Obtener propiedades más caras/baratas
    obtenerExtremos() {
        const precios = this.propiedades.map(p => ({ precio: p.precio, propiedad: p }));
        precios.sort((a, b) => a.precio - b.precio);

        return {
            masBarata: precios[0].propiedad,
            masCara: precios[precios.length - 1].propiedad
        };
    }

    // =====================================
    // MÉTODOS DE UTILIDAD
    // =====================================

    // Obtener listas únicas
    obtenerCiudades() {
        const ciudades = [...new Set(this.propiedades.map(p => p.ubicacion.ciudad))];
        return ciudades.sort();
    }

    obtenerSectores(ciudad = null) {
        let propiedades = this.propiedades;
        if (ciudad) {
            propiedades = propiedades.filter(p => p.ubicacion.ciudad === ciudad);
        }
        const sectores = [...new Set(propiedades.map(p => p.ubicacion.sector))];
        return sectores.sort();
    }

    obtenerCaracteristicasUnicas() {
        const todas = this.propiedades.flatMap(p => p.caracteristicasAdicionales);
        return [...new Set(todas)].sort();
    }

    // Formatear precio a pesos colombianos
    formatearPrecio(precio) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(precio);
    }

    // Exportar base de datos
    exportarJSON() {
        return JSON.stringify(this.propiedades, null, 2);
    }

    // Importar datos
    importarJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            this.propiedades = data;
            this.lastId = this.propiedades.length;
            return this.propiedades.length;
        } catch (error) {
            throw new Error('Error al importar JSON: ' + error.message);
        }
    }

    // Respaldar base de datos
    crearRespaldo() {
        return {
            fecha: new Date().toISOString(),
            totalPropiedades: this.propiedades.length,
            datos: [...this.propiedades]
        };
    }

    // Restaurar desde respaldo
    restaurarRespaldo(respaldo) {
        this.propiedades = [...respaldo.datos];
        this.lastId = this.propiedades.length;
        return this.propiedades.length;
    }
}

// ===========================================
// INSTANCIA GLOBAL DE LA BASE DE DATOS
// ===========================================

const db = new PropiedadesDatabase();

// ===========================================
// FUNCIONES DE CONSULTA RÁPIDA
// ===========================================

// Funciones para consultas comunes
const PropiedadesAPI = {
    // Consultas básicas
    todas: () => db.obtenerTodas(),
    porId: (id) => db.obtenerPorId(id),
    disponibles: () => db.obtenerDisponibles(),

    // Consultas por tipo
    apartamentos: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.APARTAMENTO),
    casas: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.CASA),
    locales: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.LOCAL),
    bodegas: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.BODEGA),
    lotes: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.LOTE),
    apartaestudios: () => db.obtenerPorTipo(TIPOS_PROPIEDAD.APARTAESTUDIO),

    // Consultas por transacción
    enVenta: () => db.obtenerPorTransaccion(TIPOS_TRANSACCION.VENTA),
    enArriendo: () => db.obtenerPorTransaccion(TIPOS_TRANSACCION.ARRIENDO),

    // Consultas por ciudad
    medellin: () => db.obtenerPorCiudad('Medellín'),
    envigado: () => db.obtenerPorCiudad('Envigado'),
    sabaneta: () => db.obtenerPorCiudad('Sabaneta'),
    itagui: () => db.obtenerPorCiudad('Itagüí'),
    caldas: () => db.obtenerPorCiudad('Caldas'),
    laEstrella: () => db.obtenerPorCiudad('La Estrella'),

    // Consultas por sector popular
    elPoblado: () => db.obtenerPorSector('Medellín', 'El Poblado'),
    laureles: () => db.obtenerPorSector('Medellín', 'Laureles'),
    centro: (ciudad = 'Medellín') => db.obtenerPorSector(ciudad, 'Centro'),

    // Consultas por rango de precio
    economicas: () => db.obtenerPorRangoPrecio(0, 200000000), // Hasta 200M
    medianas: () => db.obtenerPorRangoPrecio(200000000, 400000000), // 200M - 400M
    premium: () => db.obtenerPorRangoPrecio(400000000, 999999999999), // Más de 400M

    // Arriendos por rango
    arriendoEconomico: () => {
        const arriendos = db.obtenerPorTransaccion(TIPOS_TRANSACCION.ARRIENDO);
        return arriendos.filter(p => p.precio <= 2000000);
    },
    arriendoMedio: () => {
        const arriendos = db.obtenerPorTransaccion(TIPOS_TRANSACCION.ARRIENDO);
        return arriendos.filter(p => p.precio > 2000000 && p.precio <= 4000000);
    },
    arriendoPremium: () => {
        const arriendos = db.obtenerPorTransaccion(TIPOS_TRANSACCION.ARRIENDO);
        return arriendos.filter(p => p.precio > 4000000);
    },

    // Filtros especiales
    conParqueadero: () => db.filtrar({ parqueadero: true }),
    sinParqueadero: () => db.filtrar({ parqueadero: false }),
    nuevas: () => db.filtrar({ añoMin: 2020 }), // Propiedades desde 2020
    amplias: () => db.filtrar({ areaMin: 80 }), // Más de 80m²
    familiares: () => db.filtrar({ habitacionesMin: 3 }), // 3+ habitaciones

    // Búsquedas específicas
    buscar: (texto) => db.buscar(texto),
    filtrar: (criterios) => db.filtrar(criterios),

    // Estadísticas
    estadisticas: () => db.obtenerEstadisticas(),
    precios: () => db.obtenerRangosPrecios(),
    extremos: () => db.obtenerExtremos(),

    // Utilidades
    ciudades: () => db.obtenerCiudades(),
    sectores: (ciudad) => db.obtenerSectores(ciudad),
    caracteristicas: () => db.obtenerCaracteristicasUnicas(),
    formatearPrecio: (precio) => db.formatearPrecio(precio)
};

// ===========================================
// EJEMPLOS DE USO Y CONSULTAS DE PRUEBA
// ===========================================

/* console.log('🏠 BASE DE DATOS DE PROPIEDADES INMOBILIARIAS 🏠');
console.log('='.repeat(50));
console.log(`📊 Total de propiedades: ${db.propiedades.length}`);
console.log(`✅ Disponibles: ${PropiedadesAPI.disponibles().length}`);
console.log(`❌ No disponibles: ${db.propiedades.length - PropiedadesAPI.disponibles().length}`);

console.log('\n📋 ESTADÍSTICAS POR TIPO:');
const stats = PropiedadesAPI.estadisticas();
Object.entries(stats.porTipo).forEach(([tipo, cantidad]) => {
    console.log(`   ${tipo}: ${cantidad}`);
});

console.log('\n💰 RANGOS DE PRECIOS:');
const rangos = PropiedadesAPI.precios();
console.log(`   Mínimo: ${db.formatearPrecio(rangos.minimo)}`);
console.log(`   Máximo: ${db.formatearPrecio(rangos.maximo)}`);
console.log(`   Promedio: ${db.formatearPrecio(rangos.promedio)}`);

console.log('\n🏙️ PROPIEDADES POR CIUDAD:');
Object.entries(stats.porCiudad).forEach(([ciudad, cantidad]) => {
    console.log(`   ${ciudad}: ${cantidad} propiedades`);
});

console.log('\n🔍 EJEMPLOS DE CONSULTAS:');
console.log(`   Apartamentos: ${PropiedadesAPI.apartamentos().length}`);
console.log(`   En venta: ${PropiedadesAPI.enVenta().length}`);
console.log(`   En arriendo: ${PropiedadesAPI.enArriendo().length}`);
console.log(`   En El Poblado: ${PropiedadesAPI.elPoblado().length}`);
console.log(`   Con parqueadero: ${PropiedadesAPI.conParqueadero().length}`);
console.log(`   Económicas (< 200M): ${PropiedadesAPI.economicas().length}`);

console.log('\n💡 PROPIEDADES DESTACADAS:');
const extremos = PropiedadesAPI.extremos();
console.log(`   Más cara: ${extremos.masCara.titulo} - ${db.formatearPrecio(extremos.masCara.precio)}`);
console.log(`   Más barata: ${extremos.masBarata.titulo} - ${db.formatearPrecio(extremos.masBarata.precio)}`);

// Ejemplo de búsqueda
console.log('\n🔎 EJEMPLO DE BÚSQUEDA - "piscina":');
const conPiscina = PropiedadesAPI.buscar('piscina');
conPiscina.forEach(p => {
    console.log(`   ▶ ${p.titulo} - ${p.ubicacion.sector}, ${p.ubicacion.ciudad}`);
}); */

// ===========================================
// EXPORTACIÓN PARA USO EN OTROS MÓDULOS
// ===========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Constantes
        TIPOS_PROPIEDAD,
        TIPOS_TRANSACCION,
        ESTADOS_PROPIEDAD,

        // Base de datos
        PROPIEDADES_DB,
        PropiedadesDatabase,
        db,

        // API de consultas
        PropiedadesAPI
    };
}

// Para uso en navegador
if (typeof window !== 'undefined') {
    window.PropiedadesDB = {
        TIPOS_PROPIEDAD,
        TIPOS_TRANSACCION,
        ESTADOS_PROPIEDAD,
        PROPIEDADES_DB,
        PropiedadesDatabase,
        db,
        PropiedadesAPI
    };
}

// === AUTO-ADAPTER: Map PROPIEDADES_DB -> PROPERTIES_DATA ===
(function () {
    try {
        var raw = Array.isArray(window.PropiedadesDB && window.PropiedadesDB.PROPIEDADES_DB)
            ? window.PropiedadesDB.PROPIEDADES_DB
            : (typeof PROPIEDADES_DB !== 'undefined' ? PROPIEDADES_DB : []);

        var mapped = raw.map(function (p, i) {
            var id = (p.id != null ? String(p.id) : 'P' + (i + 1));
            var ubic = p.ubicacion || {};
            var imgs = Array.isArray(p.imagenes) ? p.imagenes.filter(Boolean) : (p.imagen ? [p.imagen] : []);
            var vids = Array.isArray(p.videos) ? p.videos.filter(Boolean) : [];
            var bathrooms = (p.baños != null ? p.baños : (p.banos != null ? p.banos : p.bathrooms));
            var year = (p.año != null ? p.año : (p.anio != null ? p.anio : (p.ano != null ? p.ano : p.year)));
            var statusRaw = (p.estado || p.status || '').toString().toLowerCase();
            var status = (statusRaw === 'disponible' || statusRaw === 'available') ? 'available'
                : (statusRaw === 'no disponible' || statusRaw === 'vendida' || statusRaw === 'sold') ? 'sold'
                    : (statusRaw || 'available');

            return {
                id: id,
                title: p.titulo || p.title || '',
                location: [ubic.direccion, ubic.sector, ubic.ciudad].filter(Boolean).join(', '),
                address: ubic.direccion || '',   // NUEVO
                sector: ubic.sector || '',      // NUEVO
                city: ubic.ciudad || '',      // NUEVO
                price: Number(p.precio || p.price || 0),
                type: (p.tipo || p.type || '').toString().toLowerCase(),
                transaction: (p.transaccion || p.transaction || '').toString().toLowerCase(),
                status: status,
                bedrooms: Number(p.habitaciones || p.bedrooms || 0),
                bathrooms: Number(bathrooms || 0),
                area: Number(p.area || 0),
                parking: Number((typeof p.parqueadero === 'boolean') ? (p.parqueadero ? 1 : 0) : (p.parqueadero || p.parking || 0)),
                stratum: Number(p.estrato || p.stratum || 0),
                year: Number(year || 0),
                admin: Number(p.administracion || p.admin || 0),
                description: p.descripcion || p.description || '',
                image: imgs[0] || '',
                images: imgs,
                videos: vids,
                caracteristicasAdicionales: Array.isArray(p.caracteristicasAdicionales)
                    ? p.caracteristicasAdicionales.filter(Boolean)
                    : [],
                // alias en inglés por si algún dato futuro viene así
                additionalFeatures: Array.isArray(p.additionalFeatures)
                    ? p.additionalFeatures.filter(Boolean)
                    : (Array.isArray(p.caracteristicasAdicionales) ? p.caracteristicasAdicionales.filter(Boolean) : []),
                featured: !!p.destacada
            };
        });

        if (!mapped.some(function (m) { return m.featured; })) {
            mapped.slice(0, Math.min(6, mapped.length)).forEach(function (m) { m.featured = true; });
        }

        window.PROPERTIES_DATA = mapped;
    } catch (err) {
        console.error('Adapter mapping error:', err);
        window.PROPERTIES_DATA = window.PROPERTIES_DATA || [];
    }
})();

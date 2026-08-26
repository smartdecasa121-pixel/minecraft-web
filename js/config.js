/**
 * MINECRAFT WEB - CONFIGURACIÓN GLOBAL
 * Este archivo contiene todas las constantes y configuraciones del juego
 */

const CONFIG = {
    // ========== MUNDO ==========
    WORLD: {
        // Tamaño del mundo en chunks
        RENDER_DISTANCE: 4,           // Chunks renderizados en cada dirección
        CHUNK_SIZE: 16,               // 16x16 bloques por chunk
        WORLD_HEIGHT: 256,            // Altura máxima del mundo
        SEA_LEVEL: 64,                // Nivel del agua

        // Generación de terreno
        TERRAIN: {
            // Escala de ruido de Perlin para diferentes características
            SCALE_LAND: 0.05,          // Elevaciones principales
            SCALE_DETAIL: 0.15,        // Detalles del terreno
            SCALE_CAVES: 0.08,         // Cuevas
            
            // Umbrales de generación
            MOUNTAIN_HEIGHT: 120,      // Altura máxima de montañas
            FOREST_THRESHOLD: 0.55,    // Probabilidad de árboles
            CAVE_THRESHOLD: 0.35,      // Profundidad de cuevas
        }
    },

    // ========== JUGADOR ==========
    PLAYER: {
        // Posición inicial
        SPAWN_X: 0,
        SPAWN_Y: 100,
        SPAWN_Z: 0,

        // Física del jugador
        MOVE_SPEED: 0.15,             // Velocidad de movimiento
        SPRINT_MULTIPLIER: 1.8,       // Multiplicador de velocidad al correr
        JUMP_FORCE: 0.2,              // Fuerza del salto
        GRAVITY: 0.015,               // Gravedad
        COLLISION_RADIUS: 0.3,        // Radio de colisión del jugador
        EYE_HEIGHT: 1.62,             // Altura de los ojos

        // Cámara
        LOOK_SENSITIVITY: 0.003,      // Sensibilidad del ratón
        FOV: 70,                       // Campo de visión
        VIEW_DISTANCE: 128,            // Distancia de renderizado
    },

    // ========== BLOQUES ==========
    BLOCKS: {
        SIZE: 1,                       // Tamaño de cada bloque en unidades
        
        // Tipos de bloques disponibles
        TYPES: {
            0: { name: 'Aire', color: 0x87ceeb, transparent: true, breakTime: 0 },
            1: { name: 'Tierra', color: 0x8b7355, breakTime: 0.4 },
            2: { name: 'Piedra', color: 0x808080, breakTime: 1.0 },
            3: { name: 'Madera', color: 0xd2b48c, breakTime: 0.3 },
            4: { name: 'Arena', color: 0xf4a460, breakTime: 0.5 },
            5: { name: 'Agua', color: 0x4169e1, transparent: true, liquid: true, breakTime: 0 },
            6: { name: 'Hierba', color: 0x90ee90, breakTime: 0.6 },
            7: { name: 'Ladrillo', color: 0xa0522d, breakTime: 1.2 },
            8: { name: 'Cristal', color: 0xb0e0e6, transparent: true, breakTime: 0.3 },
            9: { name: 'Oro', color: 0xffd700, breakTime: 3.0 },
            10: { name: 'Hojas', color: 0x228b22, transparent: true, breakTime: 0.2 },
        }
    },

    // ========== INTERACCIÓN ==========
    INTERACTION: {
        BREAK_RANGE: 5,               // Distancia para romper bloques
        PLACE_RANGE: 5,               // Distancia para colocar bloques
        PLACE_DELAY: 100,             // Ms entre colocaciones de bloques
        BREAK_DELAY: 100,             // Ms entre rupturas de bloques
    },

    // ========== GRÁFICOS ==========
    GRAPHICS: {
        FOG_NEAR: 50,                 // Inicio de la niebla
        FOG_FAR: 128,                 // Fin de la niebla
        FOG_COLOR: 0x87ceeb,          // Color de la niebla (celeste)
        AMBIENT_LIGHT: 0x999999,      // Luz ambiental
        DIRECTIONAL_LIGHT_COLOR: 0xffffff,
        DIRECTIONAL_LIGHT_INTENSITY: 1.0,
        
        // Sombras
        SHADOWS_ENABLED: true,
        SHADOW_MAP_SIZE: 2048,
    },

    // ========== DESARROLLO ==========
    DEBUG: {
        SHOW_WIREFRAME: false,        // Mostrar armazón de los bloques
        SHOW_COLLIDERS: false,        // Mostrar colisionadores
        INFINITE_BLOCKS: true,        // Bloques infinitos
        GODMODE: false,               // Modo dios (no tomar daño)
    }
};

/**
 * Obtener información de un tipo de bloque
 * @param {number} blockType - ID del tipo de bloque
 * @returns {object} Información del bloque
 */
function getBlockInfo(blockType) {
    return CONFIG.BLOCKS.TYPES[blockType] || CONFIG.BLOCKS.TYPES[0];
}

/**
 * Verificar si un bloque es sólido
 * @param {number} blockType - ID del tipo de bloque
 * @returns {boolean}
 */
function isBlockSolid(blockType) {
    const info = getBlockInfo(blockType);
    return blockType !== 0 && !info.liquid;
}

/**
 * Verificar si un bloque es transparente
 * @param {number} blockType - ID del tipo de bloque
 * @returns {boolean}
 */
function isBlockTransparent(blockType) {
    return getBlockInfo(blockType).transparent || false;
}

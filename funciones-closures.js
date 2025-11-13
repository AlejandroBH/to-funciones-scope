console.log("=== TAREA DE FUNCIONES Y CLOSURES ===\n");

function crearListaDeTareas() {
  let tareas = [];
  let tareasCompletadas = 0;
  let tareasNoCompletadas = 0;
  let tareasEliminadas = 0;

  const tarea = {
    completada: false,
    identificador: 1,
    fecha: new Date(),
  };

  return {
    agregarTarea: function (descripcion = "sin descripcion") {
      tareas.push({ descripcion, ...tarea });
      tareasNoCompletadas++;
      tarea.identificador++;
      console.log(`✅ Agregada: ${descripcion}`);
    },

    removerTarea: function (identificador) {
      const indiceTarea = tareas.findIndex(
        (tarea) => tarea.identificador === identificador
      );

      if (indiceTarea !== -1) {
        const descripcion = tareas[indiceTarea].descripcion;
        const estadoTarea = tareas[indiceTarea].completada;

        tareas.splice(indiceTarea, 1);
        tareasEliminadas++;

        // Atualizamos estadisticas segun el estado de la tarea eliminada
        if (estadoTarea) {
          tareasCompletadas--;
        } else {
          tareasNoCompletadas--;
        }

        console.log(`❌ Eliminada: ${descripcion}`);
      }
    },

    completarTarea: function (identificador) {
      const indiceTarea = tareas.findIndex(
        (tarea) => tarea.identificador === identificador
      );

      try {
        const descripcion = tareas[indiceTarea].descripcion;
        tareas[indiceTarea].completada = true;
        console.log(`✅ Completada: ${descripcion}`);
        tareasNoCompletadas--;
        tareasCompletadas++;
      } catch (error) {
        console.log("❌ La tarea ingresada no existe");
      }
    },

    obtenerFiltradas: (completa) => {
      if (typeof completa === "boolean") {
        const completas = tareas.filter(
          (tarea) => tarea.completada === completa
        );
        return completas;
      } else {
        throw new Error(
          "La funcion solo permite valores booleanos: true o false"
        );
      }
    },

    obtenerTodas: () => tareas,

    obtenerEstadisticas: () => {
      return {
        total: tareas.length,
        completadas: tareasCompletadas,
        incompletas: tareasNoCompletadas,
        eliminadas: tareasEliminadas,
      };
    },
  };
}

const miLista = crearListaDeTareas();

miLista.agregarTarea("Tarea 1");
miLista.agregarTarea("Tarea 2");
miLista.agregarTarea("Tarea 3");
miLista.agregarTarea("Tarea 4");
miLista.agregarTarea("Tarea 5");
miLista.agregarTarea("Tarea 6");
miLista.agregarTarea("Tarea 7");
miLista.agregarTarea("Tarea 8");

miLista.removerTarea(8);

miLista.completarTarea(1);
miLista.completarTarea(3);
miLista.completarTarea(5);

console.log("\n=== OBTENER LISTA COMPLETA ===");
console.log(miLista.obtenerTodas());

console.log("\n=== FILTRAR TAREAS COMPLETADAS ===");
console.log(miLista.obtenerFiltradas(true));

console.log("\n=== FILTRAR TAREAS INCOMPLETADAS ===");
console.log(miLista.obtenerFiltradas(false));

console.log("\n=== ESTADISTICAS ===");
console.log(miLista.obtenerEstadisticas());

// Salida en la consola
/*
=== TAREA DE FUNCIONES Y CLOSURES ===

✅ Agregada: Tarea 1
✅ Agregada: Tarea 2
✅ Agregada: Tarea 3
✅ Agregada: Tarea 4
✅ Agregada: Tarea 5
✅ Agregada: Tarea 6
✅ Agregada: Tarea 7
✅ Agregada: Tarea 8
❌ Eliminada: Tarea 8
✅ Completada: Tarea 1
✅ Completada: Tarea 3
✅ Completada: Tarea 5

=== OBTENER LISTA COMPLETA ===
[
  {
    descripcion: 'Tarea 1',
    completada: true,
    identificador: 1,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 2',
    completada: false,
    identificador: 2,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 3',
    completada: true,
    identificador: 3,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 4',
    completada: false,
    identificador: 4,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 5',
    completada: true,
    identificador: 5,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 6',
    completada: false,
    identificador: 6,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 7',
    completada: false,
    identificador: 7,
    fecha: 2025-11-13T04:43:20.513Z
  }
]

=== FILTRAR TAREAS COMPLETADAS ===
[
  {
    descripcion: 'Tarea 1',
    completada: true,
    identificador: 1,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 3',
    completada: true,
    identificador: 3,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 5',
    completada: true,
    identificador: 5,
    fecha: 2025-11-13T04:43:20.513Z
  }
]

=== FILTRAR TAREAS INCOMPLETADAS ===
[
  {
    descripcion: 'Tarea 2',
    completada: false,
    identificador: 2,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 4',
    completada: false,
    identificador: 4,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 6',
    completada: false,
    identificador: 6,
    fecha: 2025-11-13T04:43:20.513Z
  },
  {
    descripcion: 'Tarea 7',
    completada: false,
    identificador: 7,
    fecha: 2025-11-13T04:43:20.513Z
  }
]

=== ESTADISTICAS ===
{ total: 7, completadas: 3, incompletas: 4, eliminadas: 1 }
*/

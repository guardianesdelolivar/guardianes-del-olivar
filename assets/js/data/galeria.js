/**
 * GALERIA.JS (datos) — archivo fotográfico por año y operación.
 *
 * CÓMO AÑADIR FOTOS REALES (pasos a seguir):
 * 1. Guarda las imágenes dentro de la carpeta assets/galeria/ (créala si no
 *    existe). Nómbralas de forma clara, por ejemplo:
 *      assets/galeria/2026-operacion-amanecer-01.jpg
 *      assets/galeria/2026-operacion-amanecer-02.jpg
 *    (año + nombre de la operación + número, todo en minúsculas y sin espacios)
 *    Cada foto puede llevar "thumb" (miniatura ligera para la cuadrícula) y
 *    cada álbum "zip" (todas las fotos comprimidas para descargar).
 * 2. Añade aquí abajo un bloque como el del ejemplo comentado, con una
 *    entrada por cada foto, usando la ruta real del archivo y una
 *    descripción corta y honesta de lo que se ve en la imagen (eso es el
 *    "alt", lo que lee un lector de pantalla si la persona no puede ver la foto).
 * 3. No hace falta tocar galeria.html ni el código: la página se actualiza
 *    sola a partir de este archivo.
 *
 * Mientras no haya fotos reales, este archivo se queda vacío (GALERIA = [])
 * y la página muestra un aviso en vez de fotos inventadas o de relleno.
 *
 * Ejemplo (bórralo o complétalo con datos reales cuando tengáis fotos):
 *
 * const GALERIA = [
 *   {
 *     anio: 2026,
 *     albumes: [
 *       {
 *         operacion: "Operación Amanecer",
 *         fotos: [
 *           { src: "assets/galeria/2026-operacion-amanecer-01.jpg", alt: "Grupo de operadores en el punto de encuentro antes de empezar" },
 *           { src: "assets/galeria/2026-operacion-amanecer-02.jpg", alt: "Vista del campo desde la colina norte" }
 *         ]
 *       }
 *     ]
 *   }
 * ];
 */

const GALERIA = [
  {
    anio: 2026,
    albumes: [
      {
        operacion: "Partida 24 horas · 2ª edición",
        fecha: "14-15 de noviembre de 2026",
        zip: "assets/galeria/partida-24h-2026.zip",
        zipTamano: "38 MB",
        fotos: [
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-01.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-01.jpg", alt: "Partida 24 horas, 2ª edición — foto 1" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-02.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-02.jpg", alt: "Partida 24 horas, 2ª edición — foto 2" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-03.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-03.jpg", alt: "Partida 24 horas, 2ª edición — foto 3" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-04.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-04.jpg", alt: "Partida 24 horas, 2ª edición — foto 4" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-05.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-05.jpg", alt: "Partida 24 horas, 2ª edición — foto 5" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-06.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-06.jpg", alt: "Partida 24 horas, 2ª edición — foto 6" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-07.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-07.jpg", alt: "Partida 24 horas, 2ª edición — foto 7" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-08.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-08.jpg", alt: "Partida 24 horas, 2ª edición — foto 8" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-09.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-09.jpg", alt: "Partida 24 horas, 2ª edición — foto 9" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-10.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-10.jpg", alt: "Partida 24 horas, 2ª edición — foto 10" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-11.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-11.jpg", alt: "Partida 24 horas, 2ª edición — foto 11" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-12.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-12.jpg", alt: "Partida 24 horas, 2ª edición — foto 12" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-13.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-13.jpg", alt: "Partida 24 horas, 2ª edición — foto 13" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-14.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-14.jpg", alt: "Partida 24 horas, 2ª edición — foto 14" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-15.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-15.jpg", alt: "Partida 24 horas, 2ª edición — foto 15" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-16.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-16.jpg", alt: "Partida 24 horas, 2ª edición — foto 16" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-17.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-17.jpg", alt: "Partida 24 horas, 2ª edición — foto 17" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-18.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-18.jpg", alt: "Partida 24 horas, 2ª edición — foto 18" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-19.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-19.jpg", alt: "Partida 24 horas, 2ª edición — foto 19" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-20.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-20.jpg", alt: "Partida 24 horas, 2ª edición — foto 20" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-21.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-21.jpg", alt: "Partida 24 horas, 2ª edición — foto 21" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-22.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-22.jpg", alt: "Partida 24 horas, 2ª edición — foto 22" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-23.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-23.jpg", alt: "Partida 24 horas, 2ª edición — foto 23" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-24.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-24.jpg", alt: "Partida 24 horas, 2ª edición — foto 24" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-25.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-25.jpg", alt: "Partida 24 horas, 2ª edición — foto 25" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-26.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-26.jpg", alt: "Partida 24 horas, 2ª edición — foto 26" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-27.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-27.jpg", alt: "Partida 24 horas, 2ª edición — foto 27" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-28.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-28.jpg", alt: "Partida 24 horas, 2ª edición — foto 28" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-29.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-29.jpg", alt: "Partida 24 horas, 2ª edición — foto 29" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-30.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-30.jpg", alt: "Partida 24 horas, 2ª edición — foto 30" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-31.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-31.jpg", alt: "Partida 24 horas, 2ª edición — foto 31" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-32.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-32.jpg", alt: "Partida 24 horas, 2ª edición — foto 32" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-33.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-33.jpg", alt: "Partida 24 horas, 2ª edición — foto 33" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-34.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-34.jpg", alt: "Partida 24 horas, 2ª edición — foto 34" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-35.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-35.jpg", alt: "Partida 24 horas, 2ª edición — foto 35" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-36.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-36.jpg", alt: "Partida 24 horas, 2ª edición — foto 36" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-37.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-37.jpg", alt: "Partida 24 horas, 2ª edición — foto 37" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-38.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-38.jpg", alt: "Partida 24 horas, 2ª edición — foto 38" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-39.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-39.jpg", alt: "Partida 24 horas, 2ª edición — foto 39" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-40.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-40.jpg", alt: "Partida 24 horas, 2ª edición — foto 40" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-41.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-41.jpg", alt: "Partida 24 horas, 2ª edición — foto 41" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-42.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-42.jpg", alt: "Partida 24 horas, 2ª edición — foto 42" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-43.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-43.jpg", alt: "Partida 24 horas, 2ª edición — foto 43" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-44.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-44.jpg", alt: "Partida 24 horas, 2ª edición — foto 44" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-45.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-45.jpg", alt: "Partida 24 horas, 2ª edición — foto 45" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-46.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-46.jpg", alt: "Partida 24 horas, 2ª edición — foto 46" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-47.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-47.jpg", alt: "Partida 24 horas, 2ª edición — foto 47" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-48.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-48.jpg", alt: "Partida 24 horas, 2ª edición — foto 48" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-49.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-49.jpg", alt: "Partida 24 horas, 2ª edición — foto 49" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-50.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-50.jpg", alt: "Partida 24 horas, 2ª edición — foto 50" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-51.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-51.jpg", alt: "Partida 24 horas, 2ª edición — foto 51" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-52.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-52.jpg", alt: "Partida 24 horas, 2ª edición — foto 52" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-53.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-53.jpg", alt: "Partida 24 horas, 2ª edición — foto 53" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-54.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-54.jpg", alt: "Partida 24 horas, 2ª edición — foto 54" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-55.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-55.jpg", alt: "Partida 24 horas, 2ª edición — foto 55" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-56.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-56.jpg", alt: "Partida 24 horas, 2ª edición — foto 56" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-57.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-57.jpg", alt: "Partida 24 horas, 2ª edición — foto 57" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-58.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-58.jpg", alt: "Partida 24 horas, 2ª edición — foto 58" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-59.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-59.jpg", alt: "Partida 24 horas, 2ª edición — foto 59" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-60.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-60.jpg", alt: "Partida 24 horas, 2ª edición — foto 60" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-61.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-61.jpg", alt: "Partida 24 horas, 2ª edición — foto 61" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-62.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-62.jpg", alt: "Partida 24 horas, 2ª edición — foto 62" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-63.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-63.jpg", alt: "Partida 24 horas, 2ª edición — foto 63" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-64.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-64.jpg", alt: "Partida 24 horas, 2ª edición — foto 64" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-65.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-65.jpg", alt: "Partida 24 horas, 2ª edición — foto 65" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-66.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-66.jpg", alt: "Partida 24 horas, 2ª edición — foto 66" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-67.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-67.jpg", alt: "Partida 24 horas, 2ª edición — foto 67" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-68.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-68.jpg", alt: "Partida 24 horas, 2ª edición — foto 68" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-69.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-69.jpg", alt: "Partida 24 horas, 2ª edición — foto 69" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-70.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-70.jpg", alt: "Partida 24 horas, 2ª edición — foto 70" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-71.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-71.jpg", alt: "Partida 24 horas, 2ª edición — foto 71" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-72.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-72.jpg", alt: "Partida 24 horas, 2ª edición — foto 72" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-73.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-73.jpg", alt: "Partida 24 horas, 2ª edición — foto 73" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-74.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-74.jpg", alt: "Partida 24 horas, 2ª edición — foto 74" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-75.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-75.jpg", alt: "Partida 24 horas, 2ª edición — foto 75" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-76.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-76.jpg", alt: "Partida 24 horas, 2ª edición — foto 76" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-77.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-77.jpg", alt: "Partida 24 horas, 2ª edición — foto 77" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-78.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-78.jpg", alt: "Partida 24 horas, 2ª edición — foto 78" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-79.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-79.jpg", alt: "Partida 24 horas, 2ª edición — foto 79" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-80.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-80.jpg", alt: "Partida 24 horas, 2ª edición — foto 80" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-81.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-81.jpg", alt: "Partida 24 horas, 2ª edición — foto 81" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-82.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-82.jpg", alt: "Partida 24 horas, 2ª edición — foto 82" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-83.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-83.jpg", alt: "Partida 24 horas, 2ª edición — foto 83" },
          { src: "assets/galeria/partida-24h-2026/partida-24h-2026-84.jpg", thumb: "assets/galeria/partida-24h-2026/miniaturas/partida-24h-2026-84.jpg", alt: "Partida 24 horas, 2ª edición — foto 84" }
        ]
      }
    ]
  }
];

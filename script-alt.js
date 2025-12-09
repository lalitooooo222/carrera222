// Interactividad simple: recomendaciones, hoja de ruta y año en el pie.
document.addEventListener('DOMContentLoaded', function(){
  // Año en footer
  var y = new Date().getFullYear();
  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // Recomendaciones según interés
  var calcBtn = document.getElementById('calc-btn');
  var interest = document.getElementById('interest');
  var result = document.getElementById('calc-result');
  if(calcBtn && interest && result){
    calcBtn.addEventListener('click', function(){
      var v = interest.value;
      var txt = '';
      if(v === 'universidad') txt = 'Enfócate en proyectos de investigación, matemáticas y portafolio académico. Recomendada: cursos de estadística y álgebra.';
      else if(v === 'empleo') txt = 'Prioriza práctica con datasets reales, proyectos aplicados y certificaciones técnicas (Python, Git). Busca prácticas en empresas locales.';
      else if(v === 'emprender') txt = 'Trabaja en prototipos (MVP), validación con usuarios y habilidades de diseño de producto. Participa en ferias y asesorías.';
      else txt = 'Participa en competencias, talleres de investigación y aprende a documentar experimentos.';
      result.textContent = txt;
    });
  }

  // Generador de hoja de ruta (local, simple)
  var roadmapBtn = document.getElementById('roadmap-btn');
  var routeSelect = document.getElementById('route-select');
  var roadmapOut = document.getElementById('roadmap');
  if(roadmapBtn && routeSelect && roadmapOut){
    roadmapBtn.addEventListener('click', function(){
      var r = routeSelect.value;
      var steps = [];
      switch(r){
        case 'datos':
          steps = ['Semestre 1: Fundamentos de estadística y manipulación de datos','Semestre 2: Limpieza, EDA y visualización','Semestre 3: Modelado predictivo y despliegue básico'];
          break;
        case 'hardware':
          steps = ['Semestre 1: Electrónica básica y microcontroladores','Semestre 2: Integración de sensores y adquisición de datos','Semestre 3: Modelos ligeros e IA embebida'];
          break;
        case 'etica':
          steps = ['Semestre 1: Historia y fundamentos éticos','Semestre 2: Diseño responsable y privacidad','Semestre 3: Auditoría de modelos y proyectos de impacto'];
          break;
        default:
          steps = ['Semestre 1: Python y control de versiones','Semestre 2: Modelos supervisados y proyectos prácticos','Semestre 3: Despliegue y portafolio profesional'];
      }
      roadmapOut.innerHTML = '<strong>Hoja de ruta:</strong><ol>' + steps.map(function(s){ return '<li>'+s+'</li>'; }).join('') + '</ol>';
    });
  }
});
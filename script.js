
let datos = [];
const camposMostrar = ["NOMBRE","TPERSONA","CARGO","CARGO2","DEPENDENCIA","DEPENDENCIA2","CAUSA","QNA_MOV","AÑO_MOV","ENTIDAD","ENTIDAD2"];

async function cargarDatos(){
  try{
    const resp = await fetch('datos.json', {cache: "no-cache"});
    datos = await resp.json();
    document.getElementById('mensaje').textContent = `Cargados ${datos.length} registros.`;
  }catch(e){
    console.error(e);
    document.getElementById('mensaje').textContent = 'No se pudo cargar datos.json. Asegúrese de que exista y esté en la misma carpeta.';
  }
}

function mostrarResultado(reg){
  const tbody = document.querySelector('#result-table tbody');
  tbody.innerHTML = '';
  if(!reg){
    tbody.innerHTML = '<tr><td>No se encontró ningún registro para la cédula ingresada.</td></tr>';
    return;
  }
  for(const campo of camposMostrar){
    const tr = document.createElement('tr');
    const td1 = document.createElement('td');
    td1.textContent = campo;
    td1.style.fontWeight = '700';
    const td2 = document.createElement('td');
    td2.textContent = reg[campo] === undefined ? '' : reg[campo];
    tr.appendChild(td1);
    tr.appendChild(td2);
    tbody.appendChild(tr);
  }
}

function buscar(){
  const ced = document.getElementById('cedula').value.trim();
  if(!ced){ document.getElementById('mensaje').textContent = 'Ingrese una cédula.'; return; }
  const found = datos.find(r => String(r.CEDULA).replace(/\D/g,'') === ced.replace(/\D/g,''));
  document.getElementById('mensaje').textContent = '';
  mostrarResultado(found);
}

document.getElementById('buscar').addEventListener('click', buscar);
document.getElementById('cedula').addEventListener('keydown', (e)=>{ if(e.key === 'Enter') buscar(); });

cargarDatos();


'use strict';

let client = null;
let cfg = {};

try {
  cfg = JSON.parse(localStorage.getItem('j360-cloud-config')) || {};
} catch {}

function connect() {
  if (!window.supabase || !cfg.url || !cfg.key) return null;
  return window.supabase.createClient(cfg.url, cfg.key);
}

try {
  client = connect();
} catch {}

window.cloudPanel = () => {
  let el = document.getElementById('cloudpanel');
  if (!el) return;

  el.innerHTML = `
    <form id="cloudconfig">
      <input name="url" type="url" required placeholder="URL de Supabase" value="${esc(cfg.url || '')}">
      <input name="key" required placeholder="Clave publicable o anon" value="${esc(cfg.key || '')}">
      <button>Guardar conexión</button>
    </form>

    <form id="cloudlogin">
      <input type="email" name="email" required placeholder="Correo">
      <input type="password" name="password" required placeholder="Contraseña">
      <button>Iniciar sesión</button>
    </form>

    <div class="row">
      <button id="cloudpull">Descargar datos</button>
      <button id="cloudpush">Subir datos</button>
      <button id="cloudlogout">Cerrar sesión</button>
    </div>

    <p id="cloudstatus">
      Sincronización manual: descarga antes de editar en otro dispositivo. No se mezclan cambios simultáneos.
    </p>
  `;
};

const status = t => {
  let el = document.getElementById('cloudstatus');
  if (el) el.textContent = t;
  else alert(t);
};

async function user() {
  if (!client) throw Error('Configura Supabase primero.');

  let { data, error } = await client.auth.getUser();

  if (error || !data.user) {
    throw Error('Inicia sesión primero.');
  }

  return data.user;
}

document.addEventListener('submit', async e => {
  let f = e.target;

  if (!['cloudconfig', 'cloudlogin', 'aiform'].includes(f.id)) return;

  e.preventDefault();

  let v = Object.fromEntries(new FormData(f));

  try {
    if (f.id === 'cloudconfig') {

      if (
        !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(v.url) ||
        v.key.startsWith('sb_secret_')
      ) {
        throw Error('Usa la URL de proyecto y clave publicable, nunca la secreta.');
      }

      cfg = {
        url: v.url.replace(/\/$/, ''),
        key: v.key
      };

      client = connect();

      if (!client) {
        throw Error('No se pudo cargar Supabase.');
      }

      localStorage.setItem(
        'j360-cloud-config',
        JSON.stringify(cfg)
      );

      status('Configuración guardada. Inicia sesión.');

    } else if (f.id === 'cloudlogin') {

      if (!client) {
        throw Error('Configura Supabase primero.');
      }

      let { error } = await client.auth.signInWithPassword(v);

      if (error) throw error;

      f.reset();

      status('Sesión iniciada. Descarga o sube tus datos.');

    } else {

      let out = document.getElementById('airesult');

      out.textContent = 'Consultando Gemini…';

      await user();

      let { data, error } = await client.functions.invoke('gemini', {
        body: {
          prompt: v.prompt
        }
      });

      if (error) throw error;

      out.textContent =
        data.text ||
        data.reply ||
        data.error ||
        'Sin respuesta';
    }

  } catch (err) {

    if (f.id === 'aiform') {

      let el = document.getElementById('airesult');

      if (el) el.textContent = err.message;

    } else {

      status(err.message);
    }
  }
});

document.addEventListener('click', async e => {

  let id = e.target.closest('button')?.id;

  if (!['cloudpull', 'cloudpush', 'cloudlogout'].includes(id)) return;

  try {

    let u = await user();

    if (id === 'cloudlogout') {

      await client.auth.signOut();

      status('Sesión cerrada. Los datos locales siguen en este dispositivo.');

      return;
    }

    if (id === 'cloudpush') {

      if (!confirm('¿Reemplazar la copia en la nube con los datos de este dispositivo?')) return;

      let { error } = await client
        .from('j360_state')
        .upsert({
          user_id: u.id,
          payload: data,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;

      status('Datos subidos a la nube.');

    } else {

      let { data: row, error } = await client
        .from('j360_state')
        .select('payload')
        .eq('user_id', u.id)
        .maybeSingle();

      if (error) throw error;

      if (!row) {
        return status('Todavía no hay copia en la nube.');
      }

      if (!confirm('¿Reemplazar los datos locales por la copia de la nube? Exporta una copia antes si es necesario.')) return;

      data = {
        ...defaults,
        ...row.payload
      };

      render();

      status('Datos descargados.');
    }

  } catch (err) {

    status(err.message);
  }
});

window.cloudPanel();

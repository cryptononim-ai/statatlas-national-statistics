// StatAtlas bootstrap — render the hash route, re-render on hash change.
// Nothing here fetches anything: the whole site is its own files.

import { render } from './views.js';

window.addEventListener('hashchange', render);
render();

'use strict';

// Ce qui suit le « # » ne part jamais vers l'hébergeur. N'importe qui peut écrire ce lien : seul un code et une
// adresse de la forme attendue sont acceptés, et le code n'entre dans la page que comme du texte (textContent).
(function () {
  // Le point qui suit le lien dans un message est toléré.
  var LINK = /^#([A-HJKMNP-Z2-9]{3})-?([A-HJKMNP-Z2-9]{3})@[A-Za-z0-9._-]{1,253}:[0-9]{1,5}\.?$/i;

  // Le lien de l'agent : ce suffixe seul (3.9).
  var AGENT = /^#agent\.?$/;

  function show() {
    var found = LINK.exec(window.location.hash);
    var isAgent = AGENT.test(window.location.hash);
    // Sans agent publié, la page n'a pas cette section : le lien montre la consigne.
    var agent = document.getElementById('agent');
    if (agent) agent.hidden = !isAgent;
    document.getElementById('invitation').hidden = !found;
    document.getElementById('empty').hidden = !!found || (isAgent && !!agent);
    document.getElementById('code').textContent = found ? (found[1] + '-' + found[2]).toUpperCase() : '';
  }

  window.addEventListener('hashchange', show);
  show();
})();

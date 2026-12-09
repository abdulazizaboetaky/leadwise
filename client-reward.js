// Leadwise — مسار التوكنز من المتصفح، بدون Edge Functions.
// الاستخدام: window.LWTokens.init({supabaseUrl, anonKey, accessToken})
(function () {
  var cfg = null;

  function headers() {
    return {
      'content-type': 'application/json',
      apikey: cfg.anonKey,
      authorization: 'Bearer ' + cfg.accessToken,
    };
  }

  async function rpc(fn, args) {
    var r = await fetch(cfg.supabaseUrl + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(args || {}),
    });
    var text = await r.text();
    try { return JSON.parse(text); } catch (e) { return { ok: false, error: 'bad_response', raw: text.slice(0, 200) }; }
  }

  var api = {
    init: function (options) { cfg = options; return api; },

    balance: function () { return rpc('token_call', { p_user: cfg.userId, p_action: 'balance' }); },

    services: function () { return rpc('token_call', { p_user: cfg.userId, p_action: 'services' }); },

    spend: function (service) { return rpc('token_call', { p_user: cfg.userId, p_action: 'spend', p_service: service }); },

  };

  window.LWTokens = api;
})();

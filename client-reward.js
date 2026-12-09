// Leadwise — مسار التوكنز من المتصفح، بدون Edge Functions.
// الاستخدام: window.LWTokens.init({supabaseUrl, anonKey, accessToken})
// ثم: await window.LWTokens.watchRewarded(() => playAdAndResolveTrue())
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

    // يفتح إعلان مكافأة: نطلب claim من السيرفر الأول، والإعلان ما بيتفتحش غير لو الطلب اتموّل
    watchRewarded: async function (openAd) {
      var issued = await rpc('token_claim_issue', {});
      if (!issued || !issued.ok) return issued || { ok: false, error: 'issue_failed' };
      var done = false;
      try { done = await openAd(); } catch (e) { done = false; }
      if (!done) return { ok: false, error: 'ad_not_finished' };
      return rpc('token_claim_complete', { p_claim: issued.claim });
    },
  };

  window.LWTokens = api;
})();

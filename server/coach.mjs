// Local development only. No API key or SDK is imported into the app.
export function coachHandler(generate) {
  return async (req, res) => {
    const send = (status, value) => {
      res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'});
      res.end(JSON.stringify(value));
    };
    if (req.method !== 'POST') return send(405, {});
    if (!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress) ||
        !/^(localhost|127\.0\.0\.1):\d+$/.test(req.headers.host || '') ||
        req.headers.origin !== 'http://' + req.headers.host) return send(403, {});
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(415, {});
    if (!generate) return send(503, {});
    let data;
    try {
      let raw = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 16000) return send(413, {});
      }
      data = JSON.parse(raw);
    } catch { return send(400, {}); }
    const quest = data?.task === 'quest';
    let contents;
    if (quest) {
      if (!Number.isInteger(data.level) || data.level < 1 || data.level > 10000) return send(400, {});
      contents = 'Suggest a short voluntary social activity at level '+data.level+
        '. Respond as JSON with title, description, difficulty (Easy, Medium, Hard or Heroic), xp (integer 10 to 100) and category (interaction, observation or performance).';
    } else {
      if (data?.task !== 'chat' || typeof data.message !== 'string' || !data.message.trim() ||
          data.message.length > 1200 || !Array.isArray(data.history) || data.history.length > 8) return send(400, {});
      const turns=data.history.filter(t => ['model','user'].includes(t?.role) && typeof t.text==='string')
        .map(t=>({role:t.role, parts:[{text:t.text.slice(0,1200)}]}));
      while (turns[0]?.role==='model') turns.shift();
      contents = [...turns,{role:'user',parts:[{text:data.message}]}];
    }
    try {
      const text = await generate(contents,quest);
      if (!quest) return send(200,{text});
      const value = JSON.parse(text);
      if (typeof value.title!=='string' || typeof value.description!=='string' ||
          !['Easy','Medium','Hard','Heroic'].includes(value.difficulty) ||
          !['interaction','observation','performance'].includes(value.category) ||
          !Number.isInteger(value.xp) || value.xp<10 || value.xp>100) return send(502,{});
      const {title,description,difficulty,xp,category}=value;
      return send(200,{quest:{title,description,difficulty,xp,category}});
    } catch { return send(502, {}); }
  };
}

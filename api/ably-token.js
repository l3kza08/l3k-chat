const Ably = require('ably');

module.exports = (req, res) => {
  const rest = new Ably.Rest({ key: process.env.ABLY_API_KEY });
  rest.auth.createTokenRequest({}, (err, tokenRequest) => {
    if (err) return res.status(500).json({ error: err.message });
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    res.json(tokenRequest);
  });
};
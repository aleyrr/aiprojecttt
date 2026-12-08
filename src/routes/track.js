const router = require('express').Router();
const { q } = require('../db');
const { wrap } = require('../http');

// Privacy-friendly activity counter: stores only an event name, a page name and a time.
// No cookies, no IP address, no user id. Only known names are accepted.
const EVENTS = ['page_view', 'signup', 'login', 'checkout_open', 'meal_logged'];
const PAGES = ['home', 'login', 'dash', 'calc', 'plan', 'check', 'db', 'weight', 'coaches', 'appts', 'friends', 'profile', 'admin'];

router.post('/track', wrap(async (req, res) => {
  const b = req.body ?? {};
  if (EVENTS.includes(b.name)) {
    const path = PAGES.includes(b.path) ? b.path : null;
    await q('insert into events (name, path) values ($1, $2)', [b.name, path]);
  }
  res.status(204).end();
}));

module.exports = router;

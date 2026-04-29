const express = require('express');
const app = express();

app.use(express.json());

app.post('/rates', async (req, res) => {
  try {
    const postcode = (req.body?.rate?.destination?.postal_code || '').replace(/\s+/g,'').toUpperCase();

    const worker = await fetch('https://homeline-delivery-checker.lucky-wildflower-89d0.workers.dev/?eircode=' + postcode);
    const result = await worker.text();

    const rates = [];

    if (result === 'CHARGE') {
      rates.push({
        service_name: 'Remote Delivery',
        service_code: 'REMOTE',
        total_price: 3900,
        currency: 'EUR'
      });
    }

    rates.push({
      service_name: 'Standard Delivery',
      service_code: 'STANDARD',
      total_price: 0,
      currency: 'EUR'
    });

    res.json({ rates });

  } catch (e) {
    res.status(500).send('Error');
  }
});

app.get('/', (req, res) => res.send('OK'));

app.listen(8080);

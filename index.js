const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000; 

app.use(cors()); 
app.use(express.json()); 

let pushkas = [
  { id: 'org_a', orgName: 'Community Food Bank', currentAmount: 35.0, goalAmount: 250.0 },
  { id: 'org_b', orgName: 'Youth Scholarship Fund', currentAmount: 88.0, goalAmount: 150.0 },
  { id: 'org_c', orgName: 'Animal Shelter', currentAmount: 12.0, goalAmount: 100.0 },
];

app.get('/pushkas', (req, res) => {
  console.log('GET /pushkas - Returning all pushkas');
  res.json(pushkas);
});

app.post('/pushkas/:id/donate', (req, res) => {
  const { id } = req.params; 
  const { amount } = req.body; 

  console.log(`POST /pushkas/${id}/donate - Received donation of ${amount}`);

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Invalid donation amount' });
  }

  const pushka = pushkas.find(p => p.id === id);

  if (!pushka) {
    return res.status(404).json({ error: 'Pushka not found' });
  }

  pushka.currentAmount += amount;
  if (pushka.currentAmount >= pushka.goalAmount) {
    pushka.currentAmount -= pushka.goalAmount; 
  }
  
  res.json(pushka);
});

app.post('/pushkas', (req, res) => {
  const { orgName, goalAmount } = req.body;

  console.log(`POST /pushkas - Creating new pushka: ${orgName}`);
  
  if (!orgName || typeof goalAmount !== 'number' || goalAmount <= 0) {
    return res.status(400).json({ error: 'Invalid orgName or goalAmount' });
  }

  const newPushka = {
    id: `org_${Date.now()}`,
    orgName: orgName,
    goalAmount: goalAmount,
    currentAmount: 0.0,
  };

  pushkas.push(newPushka);
  
  res.status(201).json(newPushka);
});


app.listen(port, () => {
  console.log(`Tzedakah Pushka backend is running at http://localhost:${port}`);
});
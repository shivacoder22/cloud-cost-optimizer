const express = require('express');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.send('Cloud Cost Optimizer API is running!');
});

// Placeholder for cost data endpoint
app.get('/cost-data', async (req, res) => {
  res.json({ message: 'Cost data will be fetched from Azure API soon!' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
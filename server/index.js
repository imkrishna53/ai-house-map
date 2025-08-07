import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy AI layout logic
app.post('/api/generate-naksha', (req, res) => {
  const data = req.body;
  console.log("Received data:", data);

  // Just returning a basic structure for now
  const layout = {
    rooms: [],
    message: "Naksha generated successfully!",
    suggestion: `Place ${data.bedrooms} bedrooms on the south and ${data.kitchen} kitchen(s) in southeast.`,
    plan: {
      width: data.width,
      length: data.length,
      floors: data.floors,
      facing: data.facing
    }
  };

  res.json(layout);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

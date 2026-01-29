require('dotenv').config();

const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const supabase = require('./supabase');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.get("/api/orders", async (req, res) => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET ORDERS HATASI:", error);
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});


app.post("/api/orders", async (req, res) => {
  const { title, orderType, colors, notes, logo } = req.body;

  const { data, error } = await supabase.from("orders").insert([
    {
      title,
      orderType,
      colors,
      notes,
      logo,
    },
  ]);

  if (error) {
    console.error("ORDER INSERT HATASI:", error);
    return res.status(500).json({ error: error.message });
  }

  res.json({ message: "Sipariş eklendi", data });
});


app.delete("/api/orders/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("orders")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("DELETE ORDER HATASI:", error);
    return res.status(500).json({ error: error.message });
  }

  res.json({ message: "Sipariş silindi" });
});




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});

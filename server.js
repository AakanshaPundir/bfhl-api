const express = require("express");
const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Main API
app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data;

    let odd = [], even = [], alphabets = [], special = [];
    let sum = 0;

    data.forEach(item => {
      if (!isNaN(item)) {
        sum += parseInt(item);
        if (item % 2 == 0) even.push(item.toString());
        else odd.push(item.toString());
      } 
      else if (/^[a-zA-Z]$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } 
      else {
        special.push(item);
      }
    });

    const concat = alphabets.join("").split("").reverse().join("");

    res.json({
      is_success: true,
      user_id: "aakansha_pundir",
      email: "aakansha2577.be23@chitkara.edu.in",
      roll_number: "2310992577",
      odd_numbers: odd,
      even_numbers: even,
      alphabets: alphabets,
      special_characters: special,
      sum: sum.toString(),
      concat_string: concat
    });
  } catch {
    res.json({ is_success: false });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


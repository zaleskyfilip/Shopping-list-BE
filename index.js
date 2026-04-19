const express = require('express');
const shoppingListRoutes = require('./routes/shoppingList');
const listItemRoutes = require('./routes/listItem');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/shoppingList', shoppingListRoutes);
app.use('/listItem', listItemRoutes);

app.listen(PORT, () => {
    console.log(`Server úspěšně běží na http://localhost:${PORT}`);
});
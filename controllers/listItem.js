const listItemController = {
    create: (req, res) => {
        res.status(201).json({ id: Date.now().toString(), shoppingListId: req.body.shoppingListId, text: req.body.text, resolved: false });
    },
    update: (req, res) => {
        res.json({ id: req.body.id, text: req.body.text || "Původní text", resolved: req.body.resolved !== undefined ? req.body.resolved : true });
    },
    delete: (req, res) => {
        res.json({ message: "Položka smazána." });
    }
};

module.exports = listItemController;
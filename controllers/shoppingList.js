const shoppingListController = {
    create: (req, res) => {
        res.status(201).json({ id: Date.now().toString(), name: req.body.name, ownerId: "mock-user", memberIdList: [], createdAt: new Date(), updatedAt: new Date() });
    },
    list: (req, res) => {
        res.json({ itemList: [], pageInfo: { pageIndex: 0, pageSize: 20, total: 0 } });
    },
    get: (req, res) => {
        res.json({ id: req.query.id, name: "Ukázkový seznam", ownerId: "mock-user", memberIdList: [], itemList: [] });
    },
    delete: (req, res) => {
        res.json({ message: "Nákupní seznam byl smazán." });
    },
    addMember: (req, res) => {
        res.json({ id: req.body.id, memberIdList: [req.body.memberId] });
    },
    removeMember: (req, res) => {
        res.json({ id: req.body.id, memberIdList: [] });
    }
};

module.exports = shoppingListController;
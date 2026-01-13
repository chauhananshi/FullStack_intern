exports.dashboard = async (req, res) => {
  const users = await prisma.user.count();
  const stores = await prisma.store.count();
  const ratings = await prisma.rating.count();

  res.json({ users, stores, ratings });
};

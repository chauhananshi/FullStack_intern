exports.submitRating = async (req, res) => {
  const { storeId, value } = req.body;

  await prisma.rating.upsert({
    where: {
      userId_storeId: {
        userId: req.user.id,
        storeId
      }
    },
    update: { value },
    create: { value, userId: req.user.id, storeId }
  });

  res.json({ msg: "Rating submitted" });
};

export const getMe = async (req, res) => {
  try {
    const { name, email, _id } = req.user; // user set by authMiddleware
    res.status(200).json({ id: _id, name, email });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get user info' });
  }
};

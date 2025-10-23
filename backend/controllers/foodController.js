

// ➕ Add new food post
export const addFood = async (req, res) => {
  try {
    const { title, description, location, expiryDate } = req.body;
    const imageUrl = req.file ? req.file.path : null; // if using multer for image upload
    const newFood = await Food.create({
      title,
      description,
      location,
      expiryDate,
      imageUrl,
      donor: req.user._id,
    });
    res.status(201).json(newFood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📦 Get all food posts
export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate("donor", "name email");
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📍 Get single food post
export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate("donor", "name email");
    if (!food) return res.status(404).json({ message: "Food not found" });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update food post
export const updateFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    if (food.donor.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Unauthorized" });

    const updated = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🗑️ Delete food post
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    if (food.donor.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Unauthorized" });

    await food.deleteOne();
    res.json({ message: "Food deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

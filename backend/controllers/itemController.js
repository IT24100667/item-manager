import Item from '../modules/Item.js';

// get all items
const getItems = async (req, res) => { 
  try { 
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  }
  catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// get items by id
const getItemsById = async (req, res) => {
  try { 
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json(item);
  }
  catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// create new item
const createItem = async (req, res) => { 
  try {
    const { name, category, price, description, imageUrl, brandName } = req.body;
    const newItem = new Item({ name, category, price, description, imageUrl, brandName });
    await newItem.save();
    res.status(201).json(newItem);
   }
  catch (error) {
    res.status(500).json({ error: error.message });
  }
} 
// update item
const updateItem = async (req, res) => { 
  try { 
    const { name, category, price, description, imageUrl, brandName } = req.body;
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, category, price, description, imageUrl, brandName },
      {new: true, runValidators: true}
    )
    if (!updatedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json(updatedItem);
  }
  catch (error) { 
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}
// delete item
const deleteItem = async (req, res) => { 
  try { 
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json({ message: 'Item deleted successfully' });
  }
  catch (error) { 
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}

export { getItems, createItem, getItemsById, updateItem, deleteItem };
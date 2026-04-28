import { Router }  from 'express';

import { getItems, createItem, getItemsById, updateItem, deleteItem } from '../controllers/itemController.js';

const router = Router();

router.get('/', getItems);
router.post('/', createItem);
router.get('/:id', getItemsById);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);


export default router;
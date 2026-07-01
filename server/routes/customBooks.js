import express from 'express'
import {
  getCustomBooks,
  getCustomBook,
  createCustomBook,
  updateCustomBook,
  deleteCustomBook
} from '../controllers/customBooks.js'

const router = express.Router()

router.get('/', getCustomBooks)
router.get('/:id', getCustomBook)
router.post('/', createCustomBook)
router.put('/:id', updateCustomBook)
router.delete('/:id', deleteCustomBook)

export default router

const express = require('express');
const router = express.Router();

import { getDepartments, getDepartmentById } from '../controllers/departmentController';

router.get('/',    getDepartments);
router.get('/:id', getDepartmentById);

export default router;
